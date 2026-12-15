const finder = document.querySelector('.finder')
const field = finder.elements.q
const directory = document.body.classList.contains('explore')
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
  terms: words(['robotics coding programming projects', ...Array.from(card.querySelectorAll('small,h3,p,li,.meta'), node => node.textContent),
    card.dataset.topics, card.dataset.topic || '', card.querySelector('img').alt].join(' '))
}))
const choices = Array.from(filters.children)
const bands = ['', ...new Set(courses.map(item => item.band))]
let selected = bands.find(band => band === params.get('class')) || ''
field.value = (params.get('q') || '').slice(0, 100)
filters.hidden = resultsBar.hidden = false

const subject = document.querySelector('#subject')
const order = document.querySelector('#order')
if (directory) {
  for (const select of [subject, order]) {
    const value = params.get(select.id)
    if (Array.from(select.options).some(option => option.value === value)) select.value = value
    select.onchange = search
  }
}

function search() {
  const query = field.value.trim()
  const tokens = words(query)
  let count = 0
  const topic = subject?.value || ''
  const sort = order?.value || ''
  if (directory) {
    const sorted = courses.slice()
    if (sort === 'reverse') sorted.reverse()
    if (sort === 'title') sorted.sort((a,b) =>
      a.card.querySelector('h3').textContent.localeCompare(b.card.querySelector('h3').textContent))
    for (const {card} of sorted) cards.append(card)
  }
  for (const {card, band, terms} of courses) {
    const match = tokens.every(token => terms.some(term =>
      /^\d+$/.test(token) ? term === token : term.startsWith(token)
    ))
    card.hidden = Boolean((topic && topic !== card.dataset.topic) || (selected && selected !== band) || !match)
    if (!card.hidden) count++
  }
  choices.forEach((button, index) => button.setAttribute('aria-pressed', String(bands[index] === selected)))
  cards.classList.toggle('single', count === 1)
  document.querySelector('.empty').hidden = count !== 0
  resultsBar.querySelector('strong').textContent = count + (count === 1 ? ' course' : ' courses') + (query ? ' for “' + query + '”' : '')
  clearButton.hidden = !query && !selected && !topic && !sort
  const target = new URL(finder.action)
  if (query) target.searchParams.set('q', query)
  if (selected) target.searchParams.set('class', selected)
  if (topic) target.searchParams.set('subject', topic)
  if (sort) target.searchParams.set('order', sort)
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
  if (directory) subject.value = order.value = ''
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
