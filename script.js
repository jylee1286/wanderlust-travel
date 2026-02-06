// Card animations
const observer=new IntersectionObserver(e=>{e.forEach((t,i)=>{t.isIntersecting&&setTimeout(()=>{t.target.style.opacity='1';t.target.style.transform='translateY(0)'},70*i)})},{threshold:.1});
document.querySelectorAll('.destination-card,.experience-card,.testimonial-card').forEach(e=>{e.style.opacity='0';e.style.transform='translateY(30px)';e.style.transition='all .6s ease';observer.observe(e)});
console.log('%c Wanderlust ','background:#06B6D4;color:#fff;padding:8px;font-weight:bold');
