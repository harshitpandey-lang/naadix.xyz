const tray = document.querySelector('.tray')
if (tray) {
  const checks = Array.from(document.querySelectorAll('article input'))
  const compare = tray.querySelector('.action')
  const modal = document.querySelector('dialog')
  const selectedCards = () => checks.filter(check => check.checked)
  function refresh() {
    const count = selectedCards().length
    tray.hidden = count === 0
    compare.disabled = count < 2
    compare.textContent = count === 1 ? 'Select another course' : 'Compare (' + count + ')'
  }
  for (const check of checks) check.onchange = refresh
  tray.querySelector('.reset').onclick = () => {
    for (const check of checks) check.checked = false
    refresh()
  }
  compare.onclick = () => {
    const columns = selectedCards().map(check => {
      const column = document.createElement('div')
      column.append(check.closest('article').querySelector('template').content.cloneNode(true))
      return column
    })
    modal.querySelector('.comparison').replaceChildren(...columns)
    modal.showModal()
  }
  window.addEventListener('pageshow', refresh)
} else {
  const expand = document.querySelector('.expand')
  const modules = Array.from(document.querySelectorAll('#modules details'))
  const allOpen = () => modules.every(item => item.open)
  for (const item of modules) item.ontoggle = () => {
    expand.textContent = allOpen() ? 'Collapse all' : 'Expand all'
  }
  expand.onclick = () => {
    const open = !allOpen()
    for (const item of modules) item.open = open
  }
}
