const particles=document.getElementById('home')
const body=document.body
particles.addEventListener('mousemove', e => {
  const dot = document.createElement('div');
  dot.className = 'trail';
  dot.style.left = `${e.clientX}px`;
  dot.style.top  = `${e.clientY}px`;
  particles.append(dot);
  setTimeout(() => dot.remove(), 500);
});

body.addEventListener('dblclick',()=>{
    if(!document.fullscreenElement){
        particles.requestFullscreen()
    }
    else{
        document.exitFullscreen();
    }
})

