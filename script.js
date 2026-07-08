document.addEventListener('DOMContentLoaded', ()=>{
  const nav = document.getElementById('siteNav');
  const navList = document.getElementById('navList');
  const navToggle = document.getElementById('navToggle');
  const links = Array.from(document.querySelectorAll('.nav-list a'));
  const sections = links.map(l=>document.querySelector(l.getAttribute('href'))).filter(Boolean);

  // set copyright year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // toggle mobile menu
  navToggle.addEventListener('click', ()=>{
    navList.classList.toggle('show');
  });

  // close menu when clicking a link (mobile)
  links.forEach(a=>a.addEventListener('click', ()=>navList.classList.remove('show')));

  // change nav style on scroll
  function onScroll(){
    const scrolled = window.scrollY > 60;
    nav.classList.toggle('scrolled', scrolled);
    // highlight active link
    let currentIndex = sections.length-1;
    for(let i=0;i<sections.length;i++){
      const rect = sections[i].getBoundingClientRect();
      if(rect.top <= window.innerHeight*0.25){ currentIndex = i; }
    }
    links.forEach(l=>l.classList.remove('active'));
    if(links[currentIndex]) links[currentIndex].classList.add('active');
  }

  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
});
