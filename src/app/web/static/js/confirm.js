const root = document.getElementById('ui-confirm')
const titleEl = root.querySelector('.ui-confirm__title')
const textEl = root.querySelector('[data-confirm-text]')
const queue = []
let current = null

function readRequest(title, text) {
  if (title && typeof title === 'object') {
    return {
      title: title.title || 'Подтвердить?',
      text: title.text || '',
    }
  }
  return {
    title: title || 'Подтвердить?',
    text: text || '',
  }
}

function show(item) {
  current = item
  titleEl.textContent = item.title
  textEl.textContent = item.text
  textEl.hidden = !item.text
  root.setAttribute('aria-hidden', 'false')
  root.classList.add('is-open')
  document.body.classList.add('confirm-open')
  root.querySelector('[data-confirm-close].ui-btn')?.focus()
}

function finish(value) {
  const item = current
  current = null
  root.classList.remove('is-open')
  root.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('confirm-open')
  item?.resolve(value)
  const next = queue.shift()
  if (next) show(next)
}

function askConfirm(title, text) {
  const request = readRequest(title, text)
  return new Promise((resolve) => {
    const item = { ...request, resolve }
    if (current) queue.push(item)
    else show(item)
  })
}

root.addEventListener('click', (event) => {
  if (!current) return
  if (event.target.closest('[data-confirm-ok]')) {
    finish(true)
    return
  }
  if (event.target.closest('[data-confirm-close]')) finish(false)
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !current) return
  event.preventDefault()
  event.stopImmediatePropagation()
  finish(false)
}, true)

window.askConfirm = askConfirm
