document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        gsap.to(follower, {
            x: e.clientX - 16,
            y: e.clientY - 16,
            duration: 0.3
        });
    });

    // Hover effects for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, .cat-pill, .novel-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(follower, {
                scale: 1.5,
                background: 'rgba(255, 255, 255, 0.1)',
                duration: 0.3
            });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(follower, {
                scale: 1,
                background: 'transparent',
                duration: 0.3
            });
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 0';
            nav.style.background = 'rgba(15, 23, 42, 0.85)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.background = 'rgba(15, 23, 42, 0.5)';
        }
    });

    // Hero Animations
    gsap.from('.hero-content h1', {
        opacity: 0,
        y: 100,
        duration: 1.2,
        delay: 0.5,
        ease: 'power4.out'
    });

    gsap.from('.hero-content p', {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.hero-btns', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 1.1,
        ease: 'power3.out'
    });

    gsap.from('.hero-visual', {
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        delay: 0.8,
        ease: 'expo.out'
    });

    // Scroll Reveal
    ScrollReveal().reveal('.reveal', {
        distance: '60px',
        duration: 1500,
        easing: 'cubic-bezier(0.5, 0, 0, 1)',
        interval: 200,
        origin: 'bottom'
    });

    // Download Simulation
    const downloadLinks = document.querySelectorAll('.download-link');
    downloadLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const novelName = link.getAttribute('data-novel');
            
            // Premium simple feedback
            link.innerHTML = '<i class="fas fa-check"></i>';
            link.style.background = '#10b981';
            
            // Custom alert/notification logic could go here
            const msg = `"${novelName}" is being prepared for download...`;
            showNotification(msg);

            setTimeout(() => {
                link.innerHTML = '<i class="fas fa-download"></i>';
                link.style.background = 'rgba(255, 255, 255, 0.03)';
            }, 3000);
        });
    });

    function showNotification(text) {
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #6366f1;
            color: white;
            padding: 1rem 2rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10001;
            transform: translateY(100px);
            transition: 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            font-weight: 600;
        `;
        notif.innerText = text;
        document.body.appendChild(notif);

        setTimeout(() => {
            notif.style.transform = 'translateY(0)';
        }, 100);

        setTimeout(() => {
            notif.style.transform = 'translateY(100px)';
            setTimeout(() => notif.remove(), 500);
        }, 4000);
    }
});
