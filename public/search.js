const finder = document.querySelector('.finder')
const field = finder.elements.q
const directory = document.body.classList.contains('directory')
const filters = document.querySelector('.filters')
const resultsBar = document.querySelector('.results-bar')
const clearButton = resultsBar.querySelector('button')
const cards = document.querySelector('.cards')
const params = new URLSearchParams(location.search)

function words(value) {
  return value.toLowerCase()
    .replace(/micro[\s:-]*bit/g, 'microbit')
    .replace(/esp[- ]+32/g, 'esp32')
    .replace(/\b(sensors|robots|motors|projects|circuits|devices|lights|buttons|leds)\b/g, word => word.slice(0,-1))
    .replace(/\b(classes|class|grades|grade|courses|course|for|kids|the|and)\b/g, ' ')
    .match(/[a-z0-9]+/g) || []
}

const courses = Array.from(cards.children, card => ({
  card,
  band: card.dataset.class,
  terms: words(['robotics coding programming projects', ...Array.from(card.querySelectorAll('small,h3,p,li'), node => node.textContent),
    card.dataset.topics, card.querySelector('img').alt].join(' '))
}))
const choices = Array.from(filters.children)
const bands = ['', ...new Set(courses.map(item => item.band))]
let selected = bands.find(band => band === params.get('class')) || ''
field.value = (params.get('q') || '').slice(0, 100)
filters.hidden = resultsBar.hidden = false

function search() {
  const query = field.value.trim()
  const tokens = words(query)
  let count = 0
  for (const {card, band, terms} of courses) {
    const match = tokens.every(token => terms.some(term =>
      /^\d+$/.test(token) ? term === token : term.startsWith(token)
    ))
    card.hidden = Boolean((selected && selected !== band) || !match)
    if (!card.hidden) count++
  }
  choices.forEach((button, index) => button.setAttribute('aria-pressed', String(bands[index] === selected)))
  cards.classList.toggle('single', count === 1)
  document.querySelector('.empty').hidden = count !== 0
  resultsBar.querySelector('strong').textContent = count + (count === 1 ? ' course' : ' courses')
  clearButton.hidden = !query && !selected
  const target = new URL(finder.action)
  if (query) target.searchParams.set('q', query)
  if (selected) target.searchParams.set('class', selected)
  if (directory) history.replaceState(null, '', location.pathname + target.search)
  return target
}

choices.forEach((button, index) => {
  button.onclick = () => {
    selected = bands[index]
    search()
  }
})
clearButton.onclick = () => {
  selected = field.value = ''
  search()
  field.focus()
}
field.oninput = search
finder.onsubmit = event => {
  event.preventDefault()
  const url = search()
  if (!directory) location.assign(url)
  else resultsBar.scrollIntoView({block:'nearest'})
}
search()
