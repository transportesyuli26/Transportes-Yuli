// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target){
            window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
    });
});

// Animaciones fade-in al hacer scroll
const animItems = document.querySelectorAll('.animate-fade');
function animOnScroll(){
    animItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            item.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', animOnScroll);
window.addEventListener('load', animOnScroll);

// Scrollspy manual
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

function scrollSpy() {
    let scrollPos = window.scrollY + 90;
    sections.forEach(section => {
        if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
            navLinks.forEach(link => {
                link.classList.remove('active');
                if(link.getAttribute('href') === '#' + section.id){
                    link.classList.add('active');
                }
            });
        }
    });
}
window.addEventListener('scroll', scrollSpy);
window.addEventListener('load', scrollSpy);