// script.js

// Initialize EmailJS with your Public Key
(function() {
    emailjs.init("KoMz6w6LqN28STxPG"); // Replace with your EmailJS Public Key
})();

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill, .project-card, .about-image').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Contact Form Handling with EmailJS
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset messages
    nameError.style.display = 'none';
    emailError.style.display = 'none';
    subjectError.style.display = 'none';
    messageError.style.display = 'none';
    successMessage.style.display = 'none';
    loadingSpinner.style.display = 'none';

    let isValid = true;

    // Validate inputs
    if (!nameInput.value.trim()) {
        nameError.textContent = 'Name is required';
        nameError.style.display = 'block';
        isValid = false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Valid email is required';
        emailError.style.display = 'block';
        isValid = false;
    }
    if (!subjectInput.value.trim()) {
        subjectError.textContent = 'Subject is required';
        subjectError.style.display = 'block';
        isValid = false;
    }
    if (!messageInput.value.trim()) {
        messageError.textContent = 'Message is required';
        messageError.style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        loadingSpinner.style.display = 'block'; // Show spinner

        // Optional: Generate reCAPTCHA token
        let recaptchaToken = '';
        try {
            recaptchaToken = await grecaptcha.execute('YOUR_RECAPTCHA_SITE_KEY', {action: 'submit'}); // Replace with your site key
        } catch (error) {
            console.error('reCAPTCHA error:', error);
        }

        // Send form data via EmailJS
        emailjs.sendForm('service_i3ivs2s', 'template_ipyg2nj', contactForm, { // Replace with your Service ID and Template ID
            'g-recaptcha-response': recaptchaToken // Optional: Include if using reCAPTCHA
        })
        .then((response) => {
            loadingSpinner.style.display = 'none';
            successMessage.textContent = 'Message sent successfully! I\'ll get back to you soon.';
            successMessage.style.color = '#2ecc71';
            successMessage.style.display = 'block';
            contactForm.reset();
        }, (error) => {
            loadingSpinner.style.display = 'none';
            successMessage.textContent = 'Failed to send message. Please try again later.';
            successMessage.style.color = '#e74c3c';
            successMessage.style.display = 'block';
            console.error('EmailJS error:', error);
        });
    }
});

// Parallax Effect for Hero Image
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.floating-card');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});