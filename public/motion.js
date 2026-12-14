const rail = document.querySelector('.rail')
for(let n=0;n<3;n++){
  const copy=rail.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden','true')
  rail.append(copy)
}
const bot=document.querySelector('.bot')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const pause=document.querySelector('button')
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
const contact=document.querySelector('.contact')
document.addEventListener('click',e=>{if(!contact.contains(e.target))contact.open=false})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&contact.open){
    contact.open=false
    contact.querySelector('summary').focus()
  }
})
