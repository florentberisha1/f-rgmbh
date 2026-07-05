// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const heroVideo = document.getElementById('heroVideo');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Sticky Navigation with scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for sticky navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
});

// Form validation and submission helpers defined below; submit handler is registered with analytics tracking further down.

// Form validation function
function validateForm(data) {
    let isValid = true;
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        showError('name', 'Bitte geben Sie Ihren vollständigen Namen an.');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showError('email', 'Bitte geben Sie eine gültige E-Mail-Adresse an.');
        isValid = false;
    }
    
    // Phone validation (optional but if provided, should be valid)
    if (data.phone && data.phone.trim().length > 0) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(data.phone)) {
            showError('phone', 'Bitte geben Sie eine gültige Telefonnummer an.');
            isValid = false;
        }
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showError('message', 'Bitte geben Sie eine Nachricht mit mindestens 10 Zeichen ein.');
        isValid = false;
    }
    
    // Privacy checkbox validation
    if (!data.privacy) {
        showError('privacy', 'Bitte stimmen Sie der Datenschutzerklärung zu.');
        isValid = false;
    }
    
    return isValid;
}

// Show error message
function showError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    const errorElement = field.parentElement.querySelector('.form-error');
    
    field.classList.add('error');
    errorElement.textContent = message;
}

// Clear all errors
function clearErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    const errorFields = document.querySelectorAll('.form-input.error');
    
    errorElements.forEach(element => {
        element.textContent = '';
    });
    
    errorFields.forEach(field => {
        field.classList.remove('error');
    });
}

// Simulate form submission (replace with actual API call)
const WEB3FORMS_ACCESS_KEY = '206adc83-5f9f-4584-95ed-8dbc8dd0ac0c';

async function submitContactForm(data) {
    const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: data.name,
            email: data.email,
            phone: data.phone || '',
            message: data.message,
            subject: 'Neue Anfrage von F-R Gartenbau Website'
        })
    });

    const result = await response.json();
    if (!result.success) {
        throw new Error('Email could not be sent');
    }
    return result;
}

// Video fallback for mobile devices
function setupVideoFallback() {
    if (heroVideo) {
        // Check if video can play
        heroVideo.addEventListener('error', () => {
            createVideoFallback();
        });
        
        // Add fallback image for mobile devices that don't support autoplay
        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
            heroVideo.addEventListener('loadeddata', () => {
                // If video doesn't autoplay, show fallback
                setTimeout(() => {
                    if (heroVideo.paused) {
                        createVideoFallback();
                    }
                }, 1000);
            });
        }
    }
}

// Create video fallback image
function createVideoFallback() {
    if (heroVideo) {
        const fallbackImg = document.createElement('img');
        fallbackImg.src = 'public/images/slider 1.jpg'; // Use one of the existing images
        fallbackImg.className = 'video-fallback';
        fallbackImg.alt = 'F-R Gartenbau Hero Image';
        
        heroVideo.parentNode.replaceChild(fallbackImg, heroVideo);
    }
}

// Initialize video fallback
setupVideoFallback();

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        
        // Set initial opacity for fade-in effect
        img.style.transition = 'opacity 0.5s ease';
        img.style.opacity = '0';
    });
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handler for better performance
const debouncedScrollHandler = debounce(() => {
    // Add any scroll-based animations here
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add focus management for accessibility
hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
    }
});

// Initialize ARIA attributes for better accessibility
function initializeAccessibility() {
    // Add ARIA attributes to mobile menu
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-controls', 'nav-menu');
    hamburger.setAttribute('aria-label', 'Navigation umschalten');
    
    navMenu.setAttribute('id', 'nav-menu');
    navMenu.setAttribute('aria-hidden', 'true');
    
    // Update ARIA attributes when menu toggles
    const observer = new MutationObserver(() => {
        const isActive = navMenu.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isActive);
        navMenu.setAttribute('aria-hidden', !isActive);
    });
    
    observer.observe(navMenu, { attributes: true, attributeFilter: ['class'] });
}

// Initialize accessibility features
initializeAccessibility();

// Add smooth reveal animations for service cards
function animateServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
}

// Initialize service card animations
document.addEventListener('DOMContentLoaded', animateServiceCards);

// Add parallax effect to hero section (optional, performance consideration)
function setupParallax() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', debounce(() => {
            const scrolled = window.pageYOffset;
            const parallax = hero.querySelector('.hero-video');
            if (parallax) {
                const speed = 0.5;
                parallax.style.transform = `translateY(${scrolled * speed}px)`;
            }
        }, 10));
    }
}

// Initialize parallax effect (disabled for better performance on mobile)
if (window.innerWidth > 768) {
    setupParallax();
}

// Add resize handler for responsive adjustments
window.addEventListener('resize', debounce(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}, 250));

// Conversion Tracking Functions
function trackConversion(event, parameters = {}) {
    // Google Analytics Event
    if (typeof gtag !== 'undefined') {
        gtag('event', event, {
            event_category: 'engagement',
            event_label: parameters.label || '',
            value: parameters.value || 0,
            custom_parameter_1: parameters.category || 'general'
        });
    }
    
    // Facebook Pixel Event
    if (typeof fbq !== 'undefined') {
        fbq('track', event, parameters);
    }
}

// Track Form Submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Track conversion start
    trackConversion('form_submission', {
        category: 'contact_form',
        label: 'Kontaktformular'
    });
    
    // Reset previous errors
    clearErrors();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        privacy: formData.get('privacy')
    };
    
    // Validate form
    if (!validateForm(data)) {
        trackConversion('form_validation_failed', {
            category: 'contact_form',
            label: 'Validierung fehlgeschlagen'
        });
        return;
    }
    
    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Wird gesendet...';
    submitBtn.disabled = true;
    
    try {
        await submitContactForm(data);
        
        // Track successful conversion
        trackConversion('lead', {
            category: 'contact_form',
            label: 'Anfrage erfolgreich',
            value: 1
        });
        
        // Show success message
        contactForm.style.display = 'none';
        formSuccess.classList.remove('hidden');
        
        // Reset form
        contactForm.reset();
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
    } catch (error) {
        console.error('Form submission error:', error);
        showError('submit', 'Beim Senden Ihrer Anfrage ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.');
        
        // Track conversion error
        trackConversion('form_submission_error', {
            category: 'contact_form',
            label: 'Fehler bei Übermittlung'
        });
    } finally {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// Track Phone Clicks
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        trackConversion('phone_click', {
            category: 'contact',
            label: 'Telefonanruf',
            value: 1
        });
    });
});

// Track Email Clicks
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', () => {
        trackConversion('email_click', {
            category: 'contact',
            label: 'E-Mail Klick',
            value: 1
        });
    });
});

// Track CTA Button Clicks
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        trackConversion('cta_click', {
            category: 'engagement',
            label: buttonText,
            value: 1
        });
    });
});

// Track Service Card Interactions
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        const serviceTitle = card.querySelector('.service-title').textContent;
        trackConversion('service_view', {
            category: 'services',
            label: serviceTitle,
            value: index + 1
        });
    });
});

// Track Scroll Depth
let maxScroll = 0;
window.addEventListener('scroll', () => {
    const scrollPercentage = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    if (scrollPercentage > maxScroll) {
        maxScroll = scrollPercentage;
        
        // Track important scroll milestones
        if (maxScroll === 25) {
            trackConversion('scroll_25', {
                category: 'engagement',
                label: '25% Scroll Depth'
            });
        } else if (maxScroll === 50) {
            trackConversion('scroll_50', {
                category: 'engagement',
                label: '50% Scroll Depth'
            });
        } else if (maxScroll === 75) {
            trackConversion('scroll_75', {
                category: 'engagement',
                label: '75% Scroll Depth'
            });
        } else if (maxScroll === 90) {
            trackConversion('scroll_90', {
                category: 'engagement',
                label: '90% Scroll Depth'
            });
        }
    }
});

// Track Time on Page
let timeOnPage = 0;
setInterval(() => {
    timeOnPage++;
    if (timeOnPage === 30) {
        trackConversion('time_30s', {
            category: 'engagement',
            label: '30 Seconds on Page'
        });
    } else if (timeOnPage === 60) {
        trackConversion('time_60s', {
            category: 'engagement',
            label: '60 Seconds on Page'
        });
    } else if (timeOnPage === 180) {
        trackConversion('time_3m', {
            category: 'engagement',
            label: '3 Minutes on Page'
        });
    }
}, 1000);

// Social Media Sharing Functions
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent('F-R Gartenbau - Professioneller Garten- und Landschaftsbau');
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
    
    trackConversion('social_share', {
        category: 'social',
        label: 'Facebook Share',
        value: 1
    });
}

function shareOnWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Schauen Sie sich F-R Gartenbau an - Professioneller Garten- und Landschaftsbau in Kornwestheim');
    const shareUrl = `https://wa.me/?text=${text} ${url}`;
    window.open(shareUrl, '_blank');
    
    trackConversion('social_share', {
        category: 'social',
        label: 'WhatsApp Share',
        value: 1
    });
}

function shareByEmail() {
    const subject = encodeURIComponent('F-R Gartenbau - Professioneller Garten- und Landschaftsbau');
    const body = encodeURIComponent('Ich möchte Ihnen diese interessante Gartenbau-Website empfehlen: ' + window.location.href);
    const shareUrl = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = shareUrl;
    
    trackConversion('social_share', {
        category: 'social',
        label: 'Email Share',
        value: 1
    });
}

// Performance Optimizations
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Add loading="lazy" to images below the fold
        if (img.getBoundingClientRect().top > window.innerHeight) {
            img.loading = 'lazy';
        }
        
        // Add error handling
        img.onerror = function() {
            this.style.display = 'none';
            console.warn('Image failed to load:', this.src);
        };
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', () => {
    optimizeImages();
    
    // Preload critical resources
    const criticalResources = [
        'public/images/F-R_Logo_240721_130346.png',
        'public/images/slider 1.jpg'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = resource.endsWith('.png') ? 'image' : 'image';
        link.href = resource;
        document.head.appendChild(link);
    });
});

// Portfolio Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter portfolio items
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'flex';
                setTimeout(() => {
                    item.classList.add('visible');
                }, 100);
            } else {
                item.style.display = 'none';
                item.classList.remove('visible');
            }
        });
        
        // Track filter interaction
        trackConversion('portfolio_filter', {
            category: 'portfolio',
            label: filter,
            value: 1
        });
    });
});

// Portfolio Modal Function
function openPortfolioModal(projectId) {
    // Track portfolio item click
    trackConversion('portfolio_item_click', {
        category: 'portfolio',
        label: projectId,
        value: 1
    });
    
    // Here you could open a modal with more details
    // For now, we'll just scroll to contact section
    document.getElementById('contact').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
    
    // Pre-fill contact form with project interest
    const messageField = document.getElementById('message');
    if (messageField) {
        messageField.value = `Ich interessiere mich für das Projekt: ${projectId}. Bitte kontaktieren Sie mich für weitere Informationen.`;
    }
}

// Add hover effect tracking
portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const title = item.querySelector('.portfolio-info h4').textContent;
        trackConversion('portfolio_hover', {
            category: 'portfolio',
            label: title,
            value: 1
        });
    });
});

// Mosaic Gallery Lightbox
(function initMosaicLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox?.querySelector('.lightbox-image');
    const mosaicItems = document.querySelectorAll('.mosaic-item');

    if (!lightbox || !lightboxImage || mosaicItems.length === 0) return;

    let currentIndex = 0;
    const items = Array.from(mosaicItems);

    function openLightbox(index) {
        currentIndex = index;
        const item = items[currentIndex];
        lightboxImage.src = item.href;
        lightboxImage.alt = '';
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function navigate(direction) {
        currentIndex = (currentIndex + direction + items.length) % items.length;
        openLightbox(currentIndex);
    }

    mosaicItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            openLightbox(index);
        });
    });

    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => navigate(-1));
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => navigate(1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigate(-1);
        if (e.key === 'ArrowRight') navigate(1);
    });
})();


console.log('F-R Gartenbau Website initialized successfully');
