document.addEventListener('DOMContentLoaded', () => {
    // Плавна поява елементів
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    document.querySelectorAll('.glass-card, .admin-card, .contact-grid').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        observer.observe(el);
    });

    // Динамічне підсвічування меню
    const currentLocation = location.href;
    document.querySelectorAll('nav a').forEach(item => {
        if (item.href === currentLocation) {
            item.classList.add('active');
        }
    });
});