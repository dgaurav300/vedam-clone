// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Tab functionality for courses section
    initializeTabs();
    
    // Tab functionality for answer keys section
    initializeAnswerKeysTabs();
    
    // FAQ accordion functionality
    initializeFAQ();
    
    // Mobile menu functionality
    initializeMobileMenu();
    
    // Dropdown navigation functionality
    initializeDropdowns();
    
    // Testimonials slider
    initializeTestimonials();
    
    // Form handling
    initializeContactForm();
    
    // Smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Header scroll effect
    initializeHeaderScroll();
});

// Tab functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.courses-section .tab-btn');
    const tabContents = document.querySelectorAll('.courses-section .tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Answer keys tabs functionality
function initializeAnswerKeysTabs() {
    const tabButtons = document.querySelectorAll('.answer-keys-section .tab-btn');
    const tabContents = document.querySelectorAll('.answer-keys-section .tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// FAQ accordion functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Handle mobile dropdown clicks
        const mobileDropdowns = document.querySelectorAll('.nav-menu .dropdown > .nav-link');
        mobileDropdowns.forEach(link => {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    const dropdown = link.closest('.dropdown');
                    dropdown.classList.toggle('active');
                }
            });
        });
    }
}

// Dropdown navigation functionality
function initializeDropdowns() {
    const dropdownItems = document.querySelectorAll('.dropdown');
    
    dropdownItems.forEach(dropdown => {
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');
        
        if (dropdownMenu) {
            // Show dropdown on mouse enter
            dropdown.addEventListener('mouseenter', () => {
                dropdownMenu.style.opacity = '1';
                dropdownMenu.style.visibility = 'visible';
                dropdownMenu.style.transform = 'translateY(0)';
            });
            
            // Hide dropdown on mouse leave
            dropdown.addEventListener('mouseleave', () => {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateY(-10px)';
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target)) {
                    dropdownMenu.style.opacity = '0';
                    dropdownMenu.style.visibility = 'hidden';
                    dropdownMenu.style.transform = 'translateY(-10px)';
                }
            });
        }
    });
    
    // Handle dropdown item clicks
    const dropdownLinks = document.querySelectorAll('.dropdown-item');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Dropdown item clicked:', link.textContent);
            // Add your navigation logic here
        });
    });
}

// Testimonials slider
function initializeTestimonials() {
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    let currentTestimonial = 0;
    
    if (testimonialItems.length > 1) {
        setInterval(() => {
            testimonialItems[currentTestimonial].classList.remove('active');
            currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
            testimonialItems[currentTestimonial].classList.add('active');
        }, 5000); // Change every 5 seconds
    }
}

// Contact form functionality
function initializeContactForm() {
    const sendOtpBtn = document.querySelector('.send-otp-btn');
    const submitBtn = document.querySelector('.submit-btn');
    const mobileInput = document.querySelector('.mobile-input');
    
    if (sendOtpBtn && mobileInput) {
        sendOtpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const mobileNumber = mobileInput.value.trim();
            
            if (validateMobileNumber(mobileNumber)) {
                sendOtpBtn.textContent = 'OTP Sent';
                sendOtpBtn.style.background = '#27ae60';
                
                // Reset after 3 seconds
                setTimeout(() => {
                    sendOtpBtn.textContent = 'Send OTP';
                    sendOtpBtn.style.background = '#f39c12';
                }, 3000);
            } else {
                alert('Please enter a valid 10-digit mobile number');
            }
        });
    }
    
    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const mobileNumber = mobileInput.value.trim();
            
            if (validateMobileNumber(mobileNumber)) {
                alert('Thank you for your interest! Our expert will call you back soon.');
                mobileInput.value = '';
            } else {
                alert('Please enter a valid 10-digit mobile number');
            }
        });
    }
}

// Validate mobile number
function validateMobileNumber(mobile) {
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(mobile);
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href !== '#' && href !== 'javascript:void(0)') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 120; // Account for fixed header
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Header scroll effect
function initializeHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Utility function to add animation on scroll
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.course-item, .result-card, .advantage-item, .announcement-item');
    animateElements.forEach(el => observer.observe(el));
}

// Call scroll animations after DOM is loaded
document.addEventListener('DOMContentLoaded', initializeScrollAnimations);

// Additional CSS for animations (can be added to CSS file)
const style = document.createElement('style');
style.textContent = `
    .header.scrolled {
        backdrop-filter: blur(10px);
        background: rgba(255, 255, 255, 0.95);
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-menu.active {
        display: block;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        z-index: 1000;
    }
    
    .nav-menu.active .nav-list {
        flex-direction: column;
        padding: 20px;
        gap: 15px;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
    }
`;

document.head.appendChild(style);