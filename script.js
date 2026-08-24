// SCROLL-BASED NAVIGATION HIGHLIGHTING
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Update active nav link based on scroll position
    const updateActiveNav = () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
            }
        });
    };

    // Initial call
    updateActiveNav();

    // Update on scroll
    window.addEventListener('scroll', updateActiveNav);

    // Click handlers for navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// FADE-IN ANIMATIONS ON SCROLL
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all project cards and skill categories
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project, .skill-category, .experience-item');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

// SMOOTH SCROLL FOR CTA BUTTONS
document.addEventListener('DOMContentLoaded', () => {
    const ctaButtons = document.querySelectorAll('a[href^="#"]');

    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('href');
            if (href && href !== '#') {
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// HOVER EFFECTS ON TECH TAGS AND PROJECT CARDS
document.addEventListener('DOMContentLoaded', () => {
    const techTags = document.querySelectorAll('.tech-tag');
    const projects = document.querySelectorAll('.project');

    // Tech tags hover effect
    techTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'translateY(-2px)';
        });

        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'translateY(0)';
        });
    });

    // Project cards hover effect
    projects.forEach(project => {
        const projectVisual = project.querySelector('.project-visual-placeholder');

        if (projectVisual) {
            project.addEventListener('mouseenter', () => {
                projectVisual.style.background = 'linear-gradient(135deg, #1A1F26 0%, #242B34 100%)';
                projectVisual.style.borderColor = 'var(--accent-primary)';
            });

            project.addEventListener('mouseleave', () => {
                projectVisual.style.background = '';
                projectVisual.style.borderColor = '';
            });
        }
    });
});

// PROGRESSIVE LINK BEHAVIOR
document.addEventListener('DOMContentLoaded', () => {
    const externalLinks = document.querySelectorAll('a[target="_blank"]');

    externalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Allow default behavior but could add analytics here
            console.log('External link clicked:', link.href);
        });
    });
});

// RESPONSIVE SIDEBAR COLLAPSE (Optional for mobile)
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');

    // Close sidebar on mobile when clicking on main content
    if (window.innerWidth < 768) {
        mainContent.addEventListener('click', () => {
            // Optional: Close sidebar or adjust if needed
        });
    }
});

// PRESERVE SCROLL POSITION ON NAVIGATION (Back button behavior)
window.addEventListener('pageshow', () => {
    if (window.performance && window.performance.navigation.type === 2) {
        // Page was restored from cache (back button)
        window.scrollTo(0, 0);
    }
});

// CONTACT FORM VALIDATION (if needed in future)
const handleContactFormSubmit = (formId) => {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && !emailField.value) {
            e.preventDefault();
            alert('Please enter your email address');
        }
    });
};

// DYNAMIC PROJECT DETAIL LOADING (Optional for future enhancement)
document.addEventListener('DOMContentLoaded', () => {
    const projects = document.querySelectorAll('.project');

    projects.forEach((project, index) => {
        // Add data attributes for potential dynamic loading
        project.setAttribute('data-project-id', index + 1);
        project.style.opacity = '0';
        project.style.transform = 'translateY(20px)';

        setTimeout(() => {
            project.style.transition = 'all 0.6s ease-out';
            project.style.opacity = '1';
            project.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ACCESSIBILITY: Skip to main content (keyboard navigation)
document.addEventListener('DOMContentLoaded', () => {
    const skipLink = document.createElement('a');
    skipLink.href = '#work';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.position = 'absolute';
    skipLink.style.left = '-9999px';
    skipLink.style.zIndex = '999';

    skipLink.addEventListener('focus', () => {
        skipLink.style.left = '6px';
        skipLink.style.top = '6px';
        skipLink.style.padding = '8px 8px';
        skipLink.style.backgroundColor = 'var(--accent-primary)';
        skipLink.style.color = '#0F1419';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.left = '-9999px';
    });

    document.body.prepend(skipLink);
});

// PREFERS REDUCED MOTION
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// DARK MODE / LIGHT MODE DETECTION
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

if (prefersDarkScheme.matches) {
    document.documentElement.style.colorScheme = 'dark';
} else {
    document.documentElement.style.colorScheme = 'light';
}

// Listen for changes in color scheme preference
prefersDarkScheme.addEventListener('change', (e) => {
    if (e.matches) {
        document.documentElement.style.colorScheme = 'dark';
    } else {
        document.documentElement.style.colorScheme = 'light';
    }
});

// LAZY LOAD DETECTION (for future image optimization)
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// CONSOLE MESSAGE (Optional branding)
console.log('%c👋 Welcome to Jyothika\'s Portfolio', 'color: #00D4FF; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with clean code and intentional design.', 'color: #9BA0A8; font-size: 12px;');
