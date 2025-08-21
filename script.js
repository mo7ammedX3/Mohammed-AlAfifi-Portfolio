// ===== Pro Interactions for MOHAMMED ALAFIFI =====

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('header nav');
if (toggle) toggle.addEventListener('click', () => nav.classList.toggle('open'));

// Active link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('header nav a[href^="#"]');
const activate = () => {
  let fromTop = window.scrollY + 120;
  sections.forEach(sec => {
    if (fromTop >= sec.offsetTop && fromTop < sec.offsetTop + sec.offsetHeight) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${sec.id}`));
    }
  });
};
window.addEventListener('scroll', activate); activate();

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('show'); });
}, {threshold:.16});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Filters
const pills = document.querySelectorAll('.pill');
const grid = document.getElementById('project-grid');
if (grid && pills.length){
  pills.forEach(p => p.addEventListener('click', () => {
    pills.forEach(x=>x.classList.remove('active')); p.classList.add('active');
    const cat = p.dataset.filter;
    grid.querySelectorAll('.project').forEach(card => {
      const show = (cat === 'all' || card.dataset.cat === cat);
      card.style.display = show ? '' : 'none';
    });
  }));
}

// Lightbox
const lb = document.getElementById('lightbox');
if (lb){
  const lbImg = lb.querySelector('img');
  const closeBtn = lb.querySelector('.close');
  document.querySelectorAll('.project figure img').forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden','false');
    });
  });
  closeBtn.addEventListener('click', () => {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden','true');
    lbImg.src = '';
  });
  lb.addEventListener('click', (e) => { if (e.target === lb) closeBtn.click(); });
  window.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && lb.classList.contains('open')) closeBtn.click(); });
}

// Theme toggle (dark by default; light optional)
const themeBtn = document.querySelector('.theme-toggle');
if (themeBtn){
  themeBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('light');
  });
}

// Contact form simple validation (client-side)
const form = document.getElementById('contact-form');
if (form){
  form.addEventListener('submit', (e)=>{
    const email = form.querySelector('input[name="email"]');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
      e.preventDefault();
      alert('يرجى إدخال بريد إلكتروني صحيح.');
      email.focus();
    }
  });
}

// Dynamic social links (fill from CV if needed)
const SOCIAL = [
  // مثال: ضع الروابط الدقيقة من السيرة الذاتية هنا
  // {label:'LinkedIn', href:'https://www.linkedin.com/in/mohammed-hassan-al-afifi-466258348', icon:'in'},
  // {label:'Behance', href:'https://www.behance.net/USERNAME', icon:'B'},
  // {label:'GitHub', href:'https://github.com/mo7ammedx3', icon:'🐱'},
  // {label:'Instagram', href:'https://www.instagram.com/mo7ammed.x3', icon:'★'},
];
const socialContainers = document.querySelectorAll('#social-dynamic');
socialContainers.forEach(container => {
  const fallback = [
    {label:'Email', href:'mailto:Mohammedhassanalafifi@gmail.com', icon:'✉️'},
    {label:'WhatsApp', href:'https://wa.me/970598986585', icon:'🟢'},
  ];
  const data = SOCIAL.length ? SOCIAL : fallback;
  data.forEach(s => {
    const a = document.createElement('a');
    a.className = 'icon-btn';
    a.href = s.href; a.target = '_blank'; a.rel = 'noopener';
    a.title = s.label; a.textContent = s.icon;
    container.appendChild(a);
  });
});
