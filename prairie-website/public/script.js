// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('no-scroll', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }));
}

// Fade-in on scroll
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  items.forEach(el => io.observe(el));
} else {
  items.forEach(el => el.classList.add('in'));
}

// Quote form: submit to Formspree.
const form = document.getElementById('quote-form');
if (form) {
 const params = new URLSearchParams(location.search);
 const svc = (params.get('service') || '').toLowerCase();
 const type = params.get('type');
 if (['Residential','Commercial'].includes(type)) document.getElementById('f-type').value=type;
 const choices=[...form.querySelectorAll('input[name="service"]')];
 choices.forEach(c=>{if(svc.includes(c.value.toLowerCase())) c.checked=true;});
 const note=document.getElementById('form-note');
 form.addEventListener('submit',async e=>{
 e.preventDefault(); if(!form.reportValidity())return;
 if(!choices.some(c=>c.checked)){note.textContent='Please select at least one service.';choices[0].focus();return;}
 const button=form.querySelector('button[type="submit"]');button.disabled=true;note.textContent='Sending your request…';
 try {const payload=new FormData(form);payload.set('service',choices.filter(c=>c.checked).map(c=>c.value).join(', '));const r=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:payload});if(r.ok){note.textContent='Thank you! Your quote request has been submitted.';form.reset();}else{note.textContent='Unable to send. Please try again or call 780-217-1839.';}}catch{note.textContent='Unable to send. Please call 780-217-1839 or email prairieservicesyeg@gmail.com.';}finally{button.disabled=false;}
 });
}

const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
