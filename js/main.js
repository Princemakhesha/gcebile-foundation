// MOBILE MENU TOGGLE — UNCHANGED
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navList.classList.toggle('active');
    });
}

// SMOOTH SCROLLING FOR ANCHOR LINKS — NEW
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjusts for fixed header height
                    behavior: 'smooth'
                });
            }
        }
    });
});