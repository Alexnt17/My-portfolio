/* Toggle navigation menu visibility */
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

document.querySelector('.hamburger').addEventListener('click', toggleMenu);

/* Smooth scrolling for navigation links */
document.querySelectorAll('.nav-menu a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            document.querySelector('.nav-menu').classList.remove('active');
        }
    });
});

/* Filter projects by category */
function filterProjects(category) {
    document.querySelectorAll('.project').forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        filterProjects(this.dataset.category);
    });
});

/* Lightbox effect for project images */
function openLightbox(imgSrc) {
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="${imgSrc}" alt="Project Image">
                <span class="lightbox-close">&times;</span>
            </div>
        `;
        document.body.appendChild(lightbox);
        lightbox.querySelector('.lightbox-close').onclick = () => lightbox.remove();
        lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.remove(); };
    }
}

document.querySelectorAll('.project img').forEach(img => {
    img.addEventListener('click', function() {
        openLightbox(this.src);
    });
});

/* Contact form validation with real-time feedback */
const contactForm = document.querySelector('#contact-form');
const nameInput = contactForm.querySelector('[name="name"]');
const emailInput = contactForm.querySelector('[name="email"]');
const messageInput = contactForm.querySelector('[name="message"]');

function showError(input, message) {
    let error = input.nextElementSibling;
    if (!error || !error.classList.contains('error-message')) {
        error = document.createElement('span');
        error.className = 'error-message';
        input.parentNode.insertBefore(error, input.nextSibling);
    }
    error.textContent = message;
    input.classList.add('invalid');
}

function clearError(input) {
    let error = input.nextElementSibling;
    if (error && error.classList.contains('error-message')) {
        error.textContent = '';
    }
    input.classList.remove('invalid');
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

[nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
        if (!input.value.trim()) {
            showError(input, 'This field is required.');
        } else if (input === emailInput && !validateEmail(input.value)) {
            showError(input, 'Please enter a valid email.');
        } else {
            clearError(input);
        }
    });
});

contactForm.addEventListener('submit', function(e) {
    let valid = true;
    if (!nameInput.value.trim()) {
        showError(nameInput, 'Name is required.');
        valid = false;
    }
    if (!emailInput.value.trim()) {
        showError(emailInput, 'Email is required.');
        valid = false;
    } else if (!validateEmail(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email.');
        valid = false;
    }
    if (!messageInput.value.trim()) {
        showError(messageInput, 'Message is required.');
        valid = false;
    }
    if (!valid) e.preventDefault();
});