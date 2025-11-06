// Basic site interactions: toggle theme, animate skill bars, contact form mock

// theme handling
const themeKey = 'site-theme';
const themeToggleButtons = document.querySelectorAll('#theme-toggle, #theme-toggle-2, #theme-toggle-3');

function setTheme(theme){
  if(theme === 'dark'){
    document.documentElement.setAttribute('data-theme','dark');
    themeToggleButtons.forEach(b => b && (b.textContent = '☀️'));
    localStorage.setItem(themeKey, 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeToggleButtons.forEach(b => b && (b.textContent = '🌙'));
    localStorage.setItem(themeKey, 'light');
  }
}

function initTheme(){
  const saved = localStorage.getItem(themeKey) || 'light';
  setTheme(saved);
}

themeToggleButtons.forEach(btn=>{
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
});

// animate skillbars when visible
function animateSkillBars(){
  const bars = document.querySelectorAll('.skill-bar');
  bars.forEach(bar=>{
    const percent = bar.getAttribute('data-percent') || '0';
    bar.querySelector('span').style.width = percent + '%';
  });
}

// contact form stub (no backend)
function handleContact(e){
  e.preventDefault();
  const status = document.getElementById('contact-status');
  status.textContent = 'Sending...';

  // simulate send
  setTimeout(()=>{
    status.textContent = 'Message sent! I will get back to you soon.';
    e.target.reset();
  }, 900);

  return false;
}
window.handleContact = handleContact;

document.addEventListener('DOMContentLoaded', ()=>{
  // fill years in footers
  const y = new Date().getFullYear();
  document.getElementById('year') && (document.getElementById('year').textContent = y);
  document.getElementById('year-2') && (document.getElementById('year-2').textContent = y);
  document.getElementById('year-3') && (document.getElementById('year-3').textContent = y);

  initTheme();
  animateSkillBars();

  // set active nav link based on location
  const links = document.querySelectorAll('.main-nav .nav-link');
  links.forEach(a=>{
    if(a.href === location.href || a.href === location.pathname || location.pathname.endsWith(a.getAttribute('href'))){
      a.classList.add('active');
    }
  });
});
