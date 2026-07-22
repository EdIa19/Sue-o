(function(){
  // ---- estrellas de fondo ----
  const sky = document.getElementById('sky');
  if(sky){
    const STAR_COUNT = 90;
    for(let i=0;i<STAR_COUNT;i++){
      const s = document.createElement('div');
      s.className = 'star';
      const size = Math.random()*2 + 1;
      s.style.width = size+'px';
      s.style.height = size+'px';
      s.style.left = Math.random()*100+'%';
      s.style.top = Math.random()*100+'%';
      s.style.animationDelay = (Math.random()*3.5)+'s';
      s.style.animationDuration = (2 + Math.random()*2.5)+'s';
      sky.appendChild(s);
    }
    // un par de estrellas fugaces ocasionales
    for(let i=0;i<2;i++){
      const sh = document.createElement('div');
      sh.className = 'shooting-star';
      sh.style.top = (10 + Math.random()*40)+'%';
      sh.style.left = (Math.random()*20)+'%';
      sh.style.animationDelay = (i*3.2 + Math.random()*2)+'s';
      sky.appendChild(sh);
    }
  }

  // ---- transición de entrada ----
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

  // ---- click en la ilustración principal ----
  document.querySelectorAll('.illustration-wrap').forEach(wrap => {
    const msg = wrap.querySelector('.message');
    if(msg) msg.textContent = wrap.dataset.msg;
    let hideTimer = null;
    wrap.addEventListener('click', () => {
      wrap.classList.remove('bounce'); void wrap.offsetWidth; wrap.classList.add('bounce');
      if(msg){
        msg.classList.add('show');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => msg.classList.remove('show'), 2000);
      }
    });
  });

})();
