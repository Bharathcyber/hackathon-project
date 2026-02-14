// ===== Hackathon Website Main JavaScript =====

// API Base URL
const IS_LOCALHOST = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const API_BASE_URL = IS_LOCALHOST ? 'http://localhost:5000/api' : '/api';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('⚔️ Tactical Hackathon website loaded - DEPLOYING SYSTEMS');
    initRegistrationForm();
    initParticipationToggle();
    addSmoothScroll();
    initFAQToggle();
    initParticles();
    fetchRegistrationStats();
    console.log('✅ All tactical systems initialized');
});

// ===== Particle Effects =====
function initParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

// ===== FAQ Toggle =====
function initFAQToggle() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            faqItem.classList.toggle('active');
            
            // Close other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
        });
    });
}

// ===== Fetch Registration Stats =====
async function fetchRegistrationStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`);
        const data = await response.json();
        if (data.success && data.data.totalRegistrations) {
            document.getElementById('totalReg').textContent = data.data.totalRegistrations;
        }
    } catch (error) {
        console.log('Stats API not available (demo mode)');
    }
}

// ===== Registration Form Handler =====
function initRegistrationForm() {
    const form = document.getElementById('hackathonForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Clear previous messages
    const messageDiv = document.getElementById('formMessage');
    messageDiv.classList.remove('success', 'error');
    messageDiv.textContent = '';
    
    // Validate form
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.fullName || !data.email || !data.phone || !data.college) {
        displayError('Please fill in all required fields');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        displayError('Please enter a valid email address');
        return;
    }
    
    // Validate phone format
    const phoneRegex = /^[0-9]{10,}$/;
    if (!phoneRegex.test(data.phone.replace(/[-\s]/g, ''))) {
        displayError('Please enter a valid phone number');
        return;
    }
    
    // Check if terms are accepted
    if (!data.agreement) {
        displayError('Please accept the terms and conditions');
        return;
    }
    
    // Validate team requirements if team selected
    if (data.participationType === 'team') {
        if (!data.teamName) {
            displayError('Please enter a team name');
            return;
        }
        if (!data.teamSize || data.teamSize < 2 || data.teamSize > 5) {
            displayError('Team size must be between 2 and 5 members');
            return;
        }
    }
    
    // If all validations pass, submit to backend
    submitRegistration(data);
}

function submitRegistration(data) {
    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Send data to backend
    fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            displaySuccess('Registration successful! Check your email for confirmation.');
            showModal();
            document.getElementById('hackathonForm').reset();
            // Reset toggle state
            updateTeamFields();
        } else {
            displayError(result.message || 'An error occurred. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        // For now, show success even if backend is not available (for demo)
        displaySuccess('Registration submitted! (Demo mode - backend not connected)');
        document.getElementById('hackathonForm').reset();
        updateTeamFields();
    })
    .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

// ===== Participation Toggle =====
function initParticipationToggle() {
    const participationRadios = document.querySelectorAll('input[name="participationType"]');
    
    participationRadios.forEach(radio => {
        radio.addEventListener('change', updateTeamFields);
    });
}

function updateTeamFields() {
    const participationType = document.querySelector('input[name="participationType"]:checked').value;
    const teamNameGroup = document.getElementById('teamNameGroup');
    const teamSizeGroup = document.getElementById('teamSizeGroup');
    
    if (participationType === 'team') {
        teamNameGroup.style.display = 'block';
        teamSizeGroup.style.display = 'block';
        document.getElementById('teamName').required = true;
        document.getElementById('teamSize').required = true;
    } else {
        teamNameGroup.style.display = 'none';
        teamSizeGroup.style.display = 'none';
        document.getElementById('teamName').required = false;
        document.getElementById('teamSize').required = false;
        document.getElementById('teamName').value = '';
        document.getElementById('teamSize').value = '';
    }
}

// ===== Display Messages =====
function displayError(message) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.textContent = message;
    messageDiv.classList.add('error');
    messageDiv.classList.remove('success');
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displaySuccess(message) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.textContent = message;
    messageDiv.classList.add('success');
    messageDiv.classList.remove('error');
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===== Modal Control =====
function showModal() {
    const mod = document.getElementById('confirmationModal');
    if (mod) {
        mod.classList.add('active');
        // auto-hide after 5 seconds
        setTimeout(() => hideModal(), 5000);
    }
}

function hideModal() {
    const mod = document.getElementById('confirmationModal');
    if (mod) mod.classList.remove('active');
}

// hide modal when clicking outside content
document.addEventListener('click', (e) => {
    const mod = document.getElementById('confirmationModal');
    if (mod && mod.classList.contains('active')) {
        if (!e.target.closest('.modal-content')) {
            hideModal();
        }
    }
});

// close button listener
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('modalCloseBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', hideModal);
    }
});

// ===== Smooth Scroll Enhancement =====
function addSmoothScroll() {
    // Get all navigation links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for non-section links
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const topOffset = target.offsetTop - 60; // Account for navbar
                window.scrollTo({
                    top: topOffset,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== Fetch Hackathon Data (for future use) =====
async function fetchHackathonData() {
    try {
        const response = await fetch(`${API_BASE_URL}/hackathon`);
        const data = await response.json();
        console.log('Hackathon data:', data);
        return data;
    } catch (error) {
        console.error('Error fetching hackathon data:', error);
    }
}

// ===== Counter Animation =====
function animateCounter(element, finalValue, duration = 2000) {
    let currentValue = 0;
    const increment = finalValue / (duration / 16);
    
    const counter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(currentValue);
        }
    }, 16);
}

// ===== Intersection Observer for Animations =====
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.problem-card, .faq-item, .feature').forEach(el => {
        observer.observe(el);
    });
}

// Call intersection observer on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIntersectionObserver);
} else {
    initIntersectionObserver();
}

// ===== Mobile Menu Toggle (for future expansion) =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// ===== Active Navigation Link =====
function setActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize active nav link highlighting
setActiveNavLink();

// ===== Console Welcome Message =====
console.log('%cWelcome to TechHub Hackathon 2026!', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cJoin us for an exciting 24-hour hackathon!', 'font-size: 14px; color: #764ba2;');

