(function(){
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  if (toggle && nav){
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Active nav highlighting
  const map = {
    '/index.html':'home','/':'home',
    '/services.html':'services',
    '/contact.html':'contact'
  };
  const current = map[location.pathname] || '';
  document.querySelectorAll('.site-nav a').forEach(a=>{
    if (a.dataset.nav === current){
      a.classList.add('active');
      a.setAttribute('aria-current','page');
    }
  });

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact form basic validation (client-only demo)
  const form = document.getElementById('contactForm');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = ['name','email','service','message'];
      let ok = true;
      fields.forEach(id => {
        const el = document.getElementById(id);
        const err = el.parentElement.querySelector('.error');
        if (!el.value.trim()){
          ok = false;
          if (err) err.textContent = 'This field is required.';
          el.setAttribute('aria-invalid','true');
        } else {
          if (err) err.textContent = '';
          el.removeAttribute('aria-invalid');
        }
        if (id==='email' && el.value){
          const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!re.test(el.value)){
            ok = false;
            if (err) err.textContent = 'Enter a valid email.';
          }
        }
      });
      if (ok){
        alert('Thanks! Your message was captured locally. (No backend configured)');
        form.reset();
      }
    });
  }
})();
