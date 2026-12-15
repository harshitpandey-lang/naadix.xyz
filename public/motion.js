const rail = document.querySelector('.rail')
for(let n=0;n<3;n++){
  const copy=rail.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden','true')
  rail.append(copy)
}
const bot=document.querySelector('.bot')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const pause=document.querySelector('.belt button')
function setPaused(value){
  document.body.classList.toggle('paused',value)
  pause.textContent=value?'▶':'Ⅱ'
  pause.setAttribute('aria-label',value?'Play animation':'Pause animation')
}
setPaused(motion.matches)
motion.onchange=()=>setPaused(motion.matches)
pause.onclick=()=>setPaused(!document.body.classList.contains('paused'))
document.addEventListener('pointermove',e=>{
  if(document.body.classList.contains('paused'))return
  const rect=bot.getBoundingClientRect()
  const x=e.clientX-rect.left-rect.width*.5,y=e.clientY-rect.top-rect.height*.35
  const scale=Math.max(160,Math.hypot(x,y))
  bot.style.setProperty('--x',x/scale*78+'%')
  bot.style.setProperty('--y',y/scale*36+'%')
})
const gallery=document.querySelector('#sessions ol')
const controls=document.querySelector('.controls')
const [back,forward]=controls.querySelectorAll('button')
const viewer=document.querySelector('dialog')
controls.hidden=false
function updateControls(){
  back.disabled=gallery.scrollLeft<2
  forward.disabled=gallery.scrollLeft+gallery.clientWidth>=gallery.scrollWidth-2
}
function step(direction){
  const [first,second]=gallery.children
  gallery.scrollBy({left:direction*(second.offsetLeft-first.offsetLeft),behavior:motion.matches?'instant':'smooth'})
}
back.onclick=()=>step(-1)
forward.onclick=()=>step(1)
gallery.addEventListener('scroll',updateControls)
new ResizeObserver(updateControls).observe(gallery)
for(const card of gallery.children){
  const cover=card.querySelector('.cover')
  cover.setAttribute('aria-label','View '+card.querySelector('h3').textContent)
  cover.onclick=()=>{
    viewer.querySelector('.enlarged').replaceChildren(cover.querySelector('img').cloneNode())
    for(const tag of ['small','h3','p']){
      viewer.querySelector(tag).textContent=card.querySelector(tag).textContent
    }
    viewer.showModal()
    viewer.scrollTop=0
  }
}
viewer.onclick=e=>{
  if(e.target===viewer)viewer.close()
}
const filters=document.querySelector('.filters')
const cards=document.querySelector('.cards')
filters.hidden=false
Array.from(filters.children).forEach((button,index)=>{
  button.onclick=()=>{
    for(const option of filters.children) option.setAttribute('aria-pressed',String(option===button))
    cards.classList.toggle('single',index!==0)
    Array.from(cards.children).forEach((card,i)=>{card.hidden=index!==0 && i!==index-1})
  }
})
