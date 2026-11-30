document.querySelectorAll('.scenario-card__delete').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    if (form.dataset.confirmed) return
    event.preventDefault()
    if (form.dataset.pending) return
    form.dataset.pending = '1'
    const title = form.closest('.scenario-card')
      ?.querySelector('.scenario-card__title-text')
      ?.textContent
      ?.trim()
    const ok = await askConfirm(
      'Удалить сценарий?',
      title ? `«${title}» будет удалён.` : '',
    )
    delete form.dataset.pending
    if (!ok) return
    form.dataset.confirmed = '1'
    form.requestSubmit()
  })
})
