
(function(){
  const loader = document.getElementById('loader');
  if(!loader) return;

  requestAnimationFrame(() => loader.classList.add('playing'));


  const pinRevealMs = 2800;
  setTimeout(() => {
    const pin = loader.querySelector('.map-pin');
    if(pin){
      pin.classList.add('show','pulse');
    }
  }, pinRevealMs);

  const DURATION = 5000;
  setTimeout(() => {
    const progress = loader.querySelector('.progress');
    if(progress) progress.setAttribute('aria-valuenow','100');

    loader.classList.add('faded');
    setTimeout(() => {
      try { loader.remove(); } catch(e){  }
    }, 520);
  }, DURATION);


  function skipLoader(){
    try { loader.remove(); } catch(e){  }
    window.removeEventListener('keydown', onKey);
    loader.removeEventListener('click', skipLoader);
  }
  function onKey(e){ if(e.key === 'Escape') skipLoader(); }

  loader.addEventListener('click', skipLoader);
  window.addEventListener('keydown', onKey);

})();
