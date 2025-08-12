(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  const quoteForm = document.getElementById('quote-form');
  const quoteResult = document.getElementById('quote-result');
  const estPriceEl = document.getElementById('est-price');
  if (quoteForm && quoteResult && estPriceEl) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(quoteForm);
      const species = String(data.get('species')) || 'dog';
      const age = Number(data.get('age')) || 3;
      const size = String(data.get('size')) || 'medium';
      const plan = String(data.get('plan')) || 'plus';
      const deductible = Number(data.get('deductible')) || 500;
      const reimb = Number(data.get('reimb')) || 80;
      const zip = String(data.get('zip')) || '00000';

      const baseByPlan = { essential: 25, plus: 35, elite: 50 };
      const speciesFactor = species === 'dog' ? 1.2 : 1.0;
      let ageFactor = 1.0;
      if (age < 1) ageFactor = 0.9; else if (age <= 3) ageFactor = 1.0; else if (age <= 7) ageFactor = 1.2; else if (age <= 10) ageFactor = 1.5; else ageFactor = 1.8;
      const sizeFactor = { small: 1.0, medium: 1.1, large: 1.25, giant: 1.4 }[size] ?? 1.1;
      const deductibleFactor = deductible === 1000 ? 0.8 : deductible === 250 ? 1.15 : 1.0;
      const reimbFactor = reimb === 70 ? 0.9 : reimb === 90 ? 1.1 : 1.0;
      const regionFactor = (() => { const lead = zip[0]; if (lead === '9') return 1.1; if (lead === '0' || lead === '1') return 0.95; return 1.0; })();

      const base = baseByPlan[plan] ?? 35;
      let monthly = base * speciesFactor * ageFactor * sizeFactor * deductibleFactor * reimbFactor * regionFactor;
      monthly = Math.round(monthly * 100) / 100;

      estPriceEl.textContent = `$${monthly.toFixed(2)}`;
      quoteResult.hidden = false;
      quoteResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const name = encodeURIComponent(String(data.get('name') || ''));
      const email = encodeURIComponent(String(data.get('email') || ''));
      const subject = encodeURIComponent(String(data.get('subject') || ''));
      const message = encodeURIComponent(String(data.get('message') || ''));
      const body = `From: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
      window.location.href = `mailto:support@petsbest.example?subject=${subject}&body=${body}`;
    });
  }
})();