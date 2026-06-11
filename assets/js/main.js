
(function(){
  const $ = (sel, scope=document) => scope.querySelector(sel);
  const $$ = (sel, scope=document) => Array.from(scope.querySelectorAll(sel));

  const header = $('[data-header]');
  const navToggle = $('[data-nav-toggle]');
  const navMenu = $('[data-nav-menu]');
  const backTop = $('[data-top]');

  const onScroll = () => {
    header && header.classList.toggle('is-scrolled', window.scrollY > 12);
    backTop && backTop.classList.toggle('is-visible', window.scrollY > 700);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive:true });

  if(navToggle && navMenu){
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-link, .nav-cta', navMenu).forEach(a => a.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded','false');
    }));
  }

  if(backTop){ backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'})); }

  const reveals = $$('.reveal');
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){ entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold:.14 });
    reveals.forEach(el => observer.observe(el));
  } else { reveals.forEach(el => el.classList.add('is-visible')); }

  $$('[data-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const required = $$('[required]', form);
      let valid = true;
      required.forEach(field => {
        const fieldValid = field.type === 'checkbox' ? field.checked : field.value.trim().length > 0;
        field.style.borderColor = fieldValid ? '' : '#dc3545';
        valid = valid && fieldValid;
      });
      const note = $('[data-form-note]', form);
      if(note){
        note.textContent = valid ? 'Thanks. This static form is ready for WordPress/PHP integration.' : 'Please complete the required fields.';
        note.style.color = valid ? '#1b7f49' : '#dc3545';
      }
      if(valid) form.reset();
    });
  });

  const filterButtons = $$('[data-filter]');
  const cards = $$('.project-card[data-category]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cards.forEach(card => {
        const cats = card.dataset.category || '';
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  const modal = $('[data-modal]');
  if(modal){
    const modalImg = $('[data-modal-image]', modal);
    const modalType = $('[data-modal-type]', modal);
    const modalTitle = $('[data-modal-title]', modal);
    const modalLocation = $('[data-modal-location]', modal);
    const modalDesc = $('[data-modal-description]', modal);
    $$('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        if(!card.dataset.title) return;
        modalImg.src = card.dataset.image;
        modalImg.alt = card.dataset.title;
        modalType.textContent = card.dataset.type || '';
        modalTitle.textContent = card.dataset.title || '';
        modalLocation.textContent = card.dataset.location || '';
        modalDesc.textContent = card.dataset.description || '';
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden','false');
        document.body.style.overflow='hidden';
      });
    });
    $$('[data-modal-close]', modal).forEach(close => close.addEventListener('click', () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden','true');
      document.body.style.overflow='';
    }));
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && modal.classList.contains('is-open')){
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden','true');
        document.body.style.overflow='';
      }
    });
  }

  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
