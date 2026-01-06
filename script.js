// Show Package Details Modal
function showPackageDetails() {
    document.getElementById('packageModal').style.display = 'block';
}

// Close modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('packageModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        }
    }
    
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
    
    // Add click event to all view buttons
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.onclick = showPackageDetails;
    });
});

// Toggle Connect Menu
function toggleMenu(event) {
    event.preventDefault();
    const menu = document.getElementById('connectMenu');
    menu.classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const menu = document.getElementById('connectMenu');
    const connectBtn = document.querySelector('.connect-btn');
    
    if (menu && !menu.contains(event.target) && !connectBtn.contains(event.target)) {
        menu.classList.remove('active');
    }
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger lines
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Reset hamburger animation
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }));
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Window resize handler for responsive adjustments
function handleResize() {
    const width = window.innerWidth;
    const connectMenu = document.getElementById('connectMenu');
    
    // Close mobile menu on resize to desktop
    if (width > 768) {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    }
    
    // Close connect menu on resize
    if (connectMenu) {
        connectMenu.classList.remove('active');
    }
    
    // Adjust hero height on mobile
    const hero = document.querySelector('.hero');
    if (hero && width <= 480) {
        hero.style.minHeight = '90vh';
    } else if (hero) {
        hero.style.minHeight = '100vh';
    }
}

// Debounce function for resize events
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

// Add resize listener
window.addEventListener('resize', debounce(handleResize, 250));

// Hero Background Slideshow
const heroBackgrounds = [
    'image/hero1.jpg',
    'image/hero2.jpg',
    'image/hero3.jpg'
];

let currentBgIndex = 0;
const heroSection = document.querySelector('.hero');

if (heroSection) {
    function changeBackground() {
        currentBgIndex = (currentBgIndex + 1) % heroBackgrounds.length;
        heroSection.style.backgroundImage = `url('${heroBackgrounds[currentBgIndex]}')`;
    }
    
    // Change background every 4 seconds
    setInterval(changeBackground, 4000);
}

// Umrah Package Interactions
document.addEventListener('DOMContentLoaded', () => {
    // View Details buttons
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.umrah-card');
            const packageTitle = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            const nights = packageTitle.match(/\d+/)[0];
            
            // Update modal content
            document.getElementById('modalTitle').textContent = packageTitle;
            document.getElementById('modalPrice').textContent = price;
            document.getElementById('modalNights').textContent = `${nights} Nights / ${parseInt(nights) + 1} Days Stay`;
            
            // Show modal
            document.getElementById('packageModal').style.display = 'block';
        });
    });
    
    // Enquire Now buttons - removed alert functionality
    // Now handled by direct HTML anchor links
    
    // Contact buttons
    const contactBtns = document.querySelectorAll('.contact-btn');
    contactBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.location.href = 'tel:+917300055586';
        });
    });
});

// Booking Form Handling
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get form values
        const formFields = document.querySelectorAll('.form-field select, .form-field input');
        const formData = {};
        
        formFields.forEach(field => {
            if (field.value && field.value !== field.options?.[0]?.text) {
                formData[field.name || field.placeholder] = field.value;
            }
        });
        
        if (Object.keys(formData).length < 3) {
            alert('Please fill in at least departure city, dates, and accommodation preferences.');
            return;
        }
        
        alert('Searching for packages based on your preferences...\nRedirecting to results page.');
    });
}

// Visa Application Button
const visaBtn = document.querySelector('.visa-btn');
if (visaBtn) {
    visaBtn.addEventListener('click', () => {
        alert('Redirecting to Umrah Visa Application Form...\n\nRequired Documents:\n- Passport\n- Photos\n- Vaccination Certificate\n- Hotel Booking');
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        if (!data.name || !data.email || !data.message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Scroll animations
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

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.umrah-card, .feature-card, .destination-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Modal functionality
    const modal = document.getElementById('packageModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Package search functionality
function searchPackages() {
    const searchInput = document.getElementById('packageSearch');
    if (!searchInput) return;
    
    const filter = searchInput.value.toLowerCase();
    const packages = document.querySelectorAll('.umrah-card, .package-card');
    
    packages.forEach(package => {
        const title = package.querySelector('h3')?.textContent.toLowerCase() || '';
        const description = package.querySelector('p')?.textContent.toLowerCase() || '';
        
        if (title.includes(filter) || description.includes(filter)) {
            package.style.display = 'block';
        } else {
            package.style.display = 'none';
        }
    });
}

// Filter packages by price range
function filterByPrice(maxPrice) {
    const packages = document.querySelectorAll('.umrah-card, .package-card');
    
    packages.forEach(package => {
        const priceElement = package.querySelector('.price');
        if (!priceElement) return;
        
        const priceText = priceElement.textContent;
        const price = parseInt(priceText.replace(/[^0-9]/g, ''));
        
        if (price <= maxPrice || maxPrice === 0) {
            package.style.display = 'block';
        } else {
            package.style.display = 'none';
        }
    });
}