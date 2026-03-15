// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Navigation scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger skill animation when skills section is visible
                if (entry.target.classList.contains('skill-item')) {
                    animateSkillCircle(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll('.skill-item, .strength-card, .certificate-card').forEach(el => {
        observer.observe(el);
    });

    // Skill circle animation
    function animateSkillCircle(skillItem) {
        const percentage = parseInt(skillItem.dataset.percentage);
        const circle = skillItem.querySelector('.progress-ring-circle');
        const percentageText = skillItem.querySelector('.skill-percentage');
        
        // Calculate stroke dash offset
        const circumference = 2 * Math.PI * 50; // r = 50
        const offset = circumference - (percentage / 100) * circumference;
        
        // Animate circle
        circle.style.strokeDashoffset = offset;
        
        // Animate percentage counter
        let currentPercentage = 0;
        const increment = percentage / 50;
        
        const counter = setInterval(() => {
            currentPercentage += increment;
            if (currentPercentage >= percentage) {
                currentPercentage = percentage;
                clearInterval(counter);
            }
            percentageText.textContent = Math.round(currentPercentage) + '%';
        }, 30);
    }

    // Trigger skills animation when scrolling to skills section
    const skillsSection = document.getElementById('skills');
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillItems = entry.target.querySelectorAll('.skill-item');
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                        animateSkillCircle(item);
                    }, index * 150);
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Show success message (in production, you'd send this to a server)
        alert(`Thank you, ${name}! Your message has been received. I'll get back to you at ${email} as soon as possible.`);
        
        // Reset form
        contactForm.reset();
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < hero.clientHeight) {
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });

    // Add loading animation to buttons
    document.querySelectorAll('button, .cta-button, .download-button').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (!this.classList.contains('download-button')) {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });

    // Add hover sound effect placeholder (optional)
    // This is just a placeholder - in production you'd add actual sounds
    
    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Resume download tracking
    const downloadBtn = document.querySelector('.download-button');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            console.log('Resume download initiated');
        });
    }

    // Performance: Throttle scroll events
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Scroll-based animations here
                ticking = false;
            });
            ticking = true;
        }
    });

    // Initialize AOS-like animations manually
    const animatedElements = document.querySelectorAll('.skill-item, .strength-card, .certificate-card');
    
    // Add staggered animation delays
    animatedElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });

    console.log('Portfolio website initialized successfully!');
});
