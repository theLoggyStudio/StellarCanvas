/**
 * StellarCanvas Portfolio - Animation Controller
 * Handles animations and interactive behaviors (decorative only)
 * No API calls, storage, or form validation per requirements
 */

class StellarCanvasApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupSmoothScrolling();
        this.setupInteractiveAlerts();
        this.setupAccessibility();
    }

    /**
     * Navigation toggle functionality
     */
    setupNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
                
                navToggle.setAttribute('aria-expanded', !isExpanded);
                navMenu.classList.toggle('active');
                
                // Animate hamburger
                navToggle.classList.toggle('active');
            });

            // Close menu when clicking on links (mobile)
            navMenu.addEventListener('click', (e) => {
                if (e.target.classList.contains('nav-link')) {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    navToggle.classList.remove('active');
                }
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    navToggle.classList.remove('active');
                }
            });
        }
    }

    /**
     * Scroll-triggered reveal animations
     */
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add delay for staggered animation
                    const delay = Array.from(entry.target.parentNode.children)
                        .indexOf(entry.target) * 100;
                    
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all elements with reveal-on-scroll class
        const revealElements = document.querySelectorAll('.reveal-on-scroll');
        revealElements.forEach(el => observer.observe(el));
    }

    /**
     * Smooth scrolling for anchor links
     */
    setupSmoothScrolling() {
        // Smooth scroll for internal links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.getBoundingClientRect().top + 
                                    window.pageYOffset - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    }

    /**
     * Interactive alerts demonstration (alerts page only)
     */
    setupInteractiveAlerts() {
        const alertButtons = document.querySelectorAll('[data-alert]');
        const dynamicAlertsContainer = document.getElementById('dynamic-alerts');
        
        if (!alertButtons.length || !dynamicAlertsContainer) return;

        const alertTemplates = {
            success: {
                icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>`,
                title: 'Opération réussie !',
                message: 'L\'action a été effectuée avec succès.'
            },
            info: {
                icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 16v-4"/>
                    <path d="M12 8h.01"/>
                </svg>`,
                title: 'Information importante',
                message: 'Voici une notification informative pour l\'utilisateur.'
            },
            warning: {
                icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>`,
                title: 'Attention requise',
                message: 'Cette action nécessite votre attention avant de continuer.'
            },
            error: {
                icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>`,
                title: 'Erreur détectée',
                message: 'Une erreur s\'est produite. Veuillez réessayer.'
            }
        };

        alertButtons.forEach(button => {
            button.addEventListener('click', () => {
                const alertType = button.getAttribute('data-alert');
                const template = alertTemplates[alertType];
                
                if (template) {
                    this.showDynamicAlert(dynamicAlertsContainer, alertType, template);
                }
            });
        });
    }

    /**
     * Show dynamic alert with auto-dismiss
     */
    showDynamicAlert(container, type, template) {
        const alertId = `alert-${Date.now()}`;
        
        const alertHTML = `
            <div class="alert alert-${type}" role="alert" aria-live="polite" id="${alertId}" style="opacity: 0; transform: translateY(-10px);">
                <div class="alert-icon">
                    ${template.icon}
                </div>
                <div class="alert-content">
                    <h3 class="alert-title">${template.title}</h3>
                    <p class="alert-message">${template.message}</p>
                </div>
                <button class="alert-dismiss" aria-label="Fermer l'alerte" onclick="this.parentElement.remove()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', alertHTML);
        
        const newAlert = document.getElementById(alertId);
        
        // Animate in
        requestAnimationFrame(() => {
            newAlert.style.transition = 'all 0.3s ease-out';
            newAlert.style.opacity = '1';
            newAlert.style.transform = 'translateY(0)';
        });
        
        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            if (newAlert && newAlert.parentNode) {
                newAlert.style.opacity = '0';
                newAlert.style.transform = 'translateY(-10px)';
                setTimeout(() => newAlert.remove(), 300);
            }
        }, 5000);
    }

    /**
     * Enhanced accessibility features
     */
    setupAccessibility() {
        // Skip link for keyboard navigation
        this.addSkipLink();
        
        // Keyboard navigation for project cards
        this.setupKeyboardNavigation();
        
        // Focus management for modals/overlays
        this.setupFocusManagement();
    }

    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.className = 'skip-link sr-only';
        skipLink.textContent = 'Aller au contenu principal';
        
        skipLink.addEventListener('focus', () => {
            skipLink.classList.remove('sr-only');
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.classList.add('sr-only');
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add main content landmark
        const main = document.querySelector('main');
        if (main) {
            main.id = 'main-content';
        }
    }

    setupKeyboardNavigation() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Trigger hover effect for keyboard users
                    card.classList.add('keyboard-active');
                    setTimeout(() => card.classList.remove('keyboard-active'), 200);
                }
            });
        });
    }

    setupFocusManagement() {
        // Trap focus in mobile menu when open
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    navToggle.focus();
                }
            });
        }
    }
}

// Additional CSS for alert dismiss button
const additionalCSS = `
.alert-dismiss {
    background: none;
    border: none;
    cursor: pointer;
    padding: var(--space-1);
    border-radius: var(--radius-sm);
    color: currentColor;
    opacity: 0.7;
    transition: all var(--transition-fast);
    margin-left: auto;
    flex-shrink: 0;
}

.alert-dismiss:hover,
.alert-dismiss:focus {
    opacity: 1;
    background-color: rgba(0, 0, 0, 0.1);
    outline: 2px solid currentColor;
}

.keyboard-active {
    transform: translateY(-2px) !important;
    box-shadow: var(--shadow-lg) !important;
}

.skip-link {
    position: absolute;
    top: -40px;
    left: 6px;
    background: var(--accent);
    color: white;
    padding: 8px;
    border-radius: 4px;
    text-decoration: none;
    transition: top 0.3s;
    z-index: 9999;
}

.skip-link:focus {
    top: 6px;
}
`;

// Inject additional CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new StellarCanvasApp();
    });
} else {
    new StellarCanvasApp();
}