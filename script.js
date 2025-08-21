// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');

function closeMenu(){
  mobileMenu.classList.remove('active');
  overlay.classList.remove('active');
  menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
}
function openMenu(){
  mobileMenu.classList.add('active');
  overlay.classList.add('active');
  menuToggle.classList.add('active');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}
menuToggle?.addEventListener('click', ()=>{
  if(mobileMenu.classList.contains('active')) closeMenu(); else openMenu();
});
overlay?.addEventListener('click', closeMenu);

// Smooth scroll for all anchor links with hashes
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const targetId = a.getAttribute('href');
    if(!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if(target){
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
      closeMenu();
    }
  });
});

// Lock scroll when menu open (optional)
const css = document.createElement('style');
css.innerHTML = `body.no-scroll{ overflow:hidden }`;
document.head.appendChild(css);

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();
