function toggleMobileMenu() {
    const navWrapper = document.getElementById('AccessibleNav');
    const menuToggle = document.querySelector('.menu-toggle');
    

    navWrapper.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open');
    
    if (navWrapper.classList.contains('is-open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}


window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const navWrapper = document.getElementById('AccessibleNav');
        const menuToggle = document.querySelector('.menu-toggle');
        
        navWrapper.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        document.body.style.overflow = '';
    }
});