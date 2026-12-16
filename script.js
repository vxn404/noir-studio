(() => {
  const menuButton = document.querySelector('.menu-trigger');
  const menu = document.querySelector('.menu-panel');
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-hidden','true');
    menu.classList.remove('open');
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
  const revealItems = document.querySelectorAll('.reveal:not(.hero .reveal)');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.14, rootMargin:'0px 0px -35px 0px'});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));
  const toast = document.querySelector('.toast');
  let toastTimer;
  document.querySelector('.copy-email').addEventListener('click', async e => {
    const button = e.currentTarget;
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = 'EMAIL COPIED';
    } catch {
      const area = document.createElement('textarea');
      area.value = value; area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      const copied = document.execCommand('copy'); area.remove();
      toast.textContent = copied ? 'EMAIL COPIED' : value;
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  const heroArt = document.querySelector('.hero-art');
  if (heroArt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(pointer:fine)').matches) {
    let raf = 0;
    window.addEventListener('pointermove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = heroArt.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;
        heroArt.style.setProperty('--mx', (x * 9).toFixed(2) + 'px');
        heroArt.style.setProperty('--my', (y * 9).toFixed(2) + 'px');
        raf = 0;
      });
    }, {passive:true});
  }
})();