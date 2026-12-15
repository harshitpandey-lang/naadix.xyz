const contact=document.querySelector('.contact')
document.addEventListener('click',e=>{if(!contact.contains(e.target))contact.open=false})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&contact.open){
    contact.open=false
    contact.querySelector('summary').focus()
  }
})
