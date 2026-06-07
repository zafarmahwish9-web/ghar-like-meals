// ===== STICKY NAVBAR =====
// Adds a class when user scrolls down, making navbar slightly more solid
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// ===== MOBILE MENU TOGGLE =====
// Opens/closes the nav links on small screens
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('open');
    });
});


// ===== ACTIVE NAV LINK ON SCROLL =====
// Highlights the correct nav link based on which section is visible
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('#nav-links a');

window.addEventListener('scroll', function () {
    let currentSection = '';

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    allNavLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});


// ===== SCROLL FADE-IN ANIMATION =====
// Elements with these classes appear smoothly when they scroll into view
const fadeElements = document.querySelectorAll(
    '.service-card, .feature-item, .testimonial-card, .client-logo, .info-item'
);

fadeElements.forEach(function (el) {
    el.classList.add('fade-in');
});

function checkFadeIn() {
    const windowBottom = window.scrollY + window.innerHeight;

    fadeElements.forEach(function (el) {
        const elementTop = el.getBoundingClientRect().top + window.scrollY;
        if (windowBottom > elementTop + 60) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkFadeIn);
checkFadeIn(); // Run once on page load so visible items show immediately


// ===== CONTACT FORM VALIDATION =====
// Checks that name and email are filled in before submitting
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', function (event) {
    // Stop the page from reloading (default form behaviour)
    event.preventDefault();

    let isValid = true;

    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');

    // Clear any previous error messages
    nameError.textContent = '';
    emailError.textContent = '';
    nameField.classList.remove('error');
    emailField.classList.remove('error');

    // Check name is not empty
    if (nameField.value.trim() === '') {
        nameError.textContent = 'Please enter your name.';
        nameField.classList.add('error');
        isValid = false;
    }

    // Check email looks valid
    const emailValue = emailField.value.trim();
    if (emailValue === '') {
        emailError.textContent = 'Please enter your email.';
        emailField.classList.add('error');
        isValid = false;
    } else if (!emailValue.includes('@') || !emailValue.includes('.')) {
        emailError.textContent = 'Please enter a valid email address.';
        emailField.classList.add('error');
        isValid = false;
    }

    // If all good, show success message
    if (isValid) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Wait 1 second to simulate sending, then show success
        setTimeout(function () {
            contactForm.reset();
            formSuccess.style.display = 'block';
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;

            // Hide the success message after 5 seconds
            setTimeout(function () {
                formSuccess.style.display = 'none';
            }, 5000);
        }, 1000);
    }
});


// ===== COUNTER ANIMATION =====
// The numbers in the hero stats bar count up when the page loads
function animateCounter(element, target, duration) {
    let start = 0;
    const step = target / (duration / 16);

    const timer = setInterval(function () {
        start += step;
        if (start >= target) {
            start = target;
            clearInterval(timer);
        }
        const suffix = element.dataset.suffix || '';
        element.textContent = Math.floor(start) + suffix;
    }, 16);
}

window.addEventListener('load', function () {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(function (stat) {
        const text = stat.textContent;
        // Pull the number out of text like "500+", "100%", "3"
        const number = parseInt(text.replace(/\D/g, ''), 10);
        const suffix = text.replace(/[0-9]/g, '');
        stat.dataset.suffix = suffix;
        animateCounter(stat, number, 1500);
    });
});