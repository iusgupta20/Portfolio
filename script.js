// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Close Mobile Menu on Link Click
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 15, 28, 0.9)';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        navbar.style.background = 'rgba(10, 15, 28, 0.7)';
        navbar.style.boxShadow = 'none';
    }
});

// Typing Effect for Role
const roleElement = document.querySelector('.role');
const roles = ['Software Developer', 'Full Stack Developer', 'Problem Solver', 'Tech Enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        roleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000; // Pause before deleting
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start Everything
document.addEventListener('DOMContentLoaded', () => {
    if (roles.length) setTimeout(typeEffect, 1000);
    fetchCodeforcesStats();
});

// Scroll Reveal Effect
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply initial styles and observe all cards and sections
document.querySelectorAll('.glass-card, .timeline-item, .section-title, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Back to Top Button Logic
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Contact Form Handling (Mock)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.innerHTML;
        
        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            
            formStatus.textContent = 'Message sent successfully! (Demo)';
            formStatus.style.color = '#10b981';
            
            contactForm.reset();
            
            setTimeout(() => {
                formStatus.textContent = '';
            }, 5000);
        }, 1500);
    });
}

// Certificate Modal Logic
const modal = document.getElementById('cert-modal');
const modalImg = document.getElementById("modal-img");
const captionText = document.getElementById("modal-caption");
const viewBtns = document.querySelectorAll('.view-cert-btn');
const closeBtn = document.querySelector('.close-modal');

viewBtns.forEach(btn => {
    btn.onclick = function() {
        modal.style.display = "block";
        modalImg.src = this.getAttribute('data-image');
        captionText.innerHTML = this.closest('.cert-item').querySelector('h3').innerHTML;
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
});

if (closeBtn) {
    closeBtn.onclick = function() {
        modal.style.display = "none";
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside the image
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = 'auto';
    }
}

// Update Year
document.getElementById('year').textContent = new Date().getFullYear();

// Coding Profiles Data Fetching
async function fetchCodeforcesStats() {
    const handle = 'iusgupta20';
    const cfRating = document.getElementById('cf-rating');
    
    if (!cfRating) return;
    
    try {
        const response = await fetch(`https://codeforces.com/api/user.info?handles=${handle}`);
        const data = await response.json();
        
        if (data.status === 'OK') {
            const user = data.result[0];
            if (user.rating) {
                cfRating.textContent = user.rating;
                cfRating.style.color = getCodeforcesColor(user.rating);
                cfRating.style.fontWeight = '800';
            } else {
                cfRating.textContent = 'Newbie';
                cfRating.style.color = '#ccc';
            }
        } else {
            cfRating.textContent = 'N/A';
        }
    } catch (error) {
        console.error('Error fetching Codeforces stats:', error);
        cfRating.textContent = 'N/A';
    }
}

function getCodeforcesColor(rating) {
    if (rating < 1200) return '#ccc'; // Newbie
    if (rating < 1400) return '#7f7'; // Pupil
    if (rating < 1600) return '#77ddbb'; // Specialist
    if (rating < 1900) return '#aaf'; // Expert
    if (rating < 2100) return '#f8f'; // Candidate Master
    if (rating < 2300) return '#ffcc88'; // Master
    if (rating < 2400) return '#ffbb55'; // International Master
    if (rating < 2600) return '#ff7777'; // Grandmaster
    if (rating < 3000) return '#ff3333'; // International Grandmaster
    return '#aa0000'; // Legendary Grandmaster
}
