document.addEventListener('DOMContentLoaded', function() {
    // Animación de barras de habilidades
    function animarBarrasHabilidad() {
        const barras = document.querySelectorAll('.progreso-habilidad');
        
        barras.forEach(barra => {
            const porcentaje = barra.getAttribute('data-porcentaje');
            barra.style.width = porcentaje + '%';
            
            // Cambiar color según el porcentaje
            if(porcentaje < 40) {
                barra.style.backgroundColor = '#ff5555';
            } else if(porcentaje < 70) {
                barra.style.backgroundColor = '#ffaa44';
            } else {
                barra.style.backgroundColor = '#64ffda';
            }
        });
    }

    // Observador para animar las barras cuando son visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                animarBarrasHabilidad();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Observar la sección de habilidades
    const seccionHabilidades = document.getElementById('habilidades');
    if(seccionHabilidades) {
        observer.observe(seccionHabilidades);
    }

    // Menú móvil
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling para enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Cambiar clase activa en navegación al desplazarse
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if(pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});