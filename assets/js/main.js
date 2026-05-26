/**
 * Urja Industries - Main Application JavaScript
 * Controls: Sticky Header, Mobile Navigation, Testimonial Slider, Accordions,
 * Live Solar Calculator, Dynamics Contact Replacement, Contact Forms, and Scroll Reveals.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // Initialize Company Details from config.js
    initCompanyDetails();

    // Initialize Header & Mobile Drawer Navigation
    initNavigation();

    // Initialize Testimonial Slider
    initTestimonialSlider();

    // Initialize FAQ Accordion Toggle
    initFaqAccordion();

    // Initialize Interactive Solar Savings Calculator
    initSolarCalculator();

    // Initialize Contact Form and Success Modal
    initContactForm();

    // Initialize Scroll Reveal Animations
    initScrollReveal();
});

/* ==========================================================================
   1. Dynamic Contact Replacements
   ========================================================================== */
function initCompanyDetails() {
    if (typeof URJA_CONFIG === 'undefined') {
        console.warn("URJA_CONFIG is undefined. Make sure config.js is loaded first.");
        return;
    }

    const config = URJA_CONFIG;

    // Direct Text Replacements
    document.querySelectorAll(".company-phone").forEach(el => el.textContent = config.phone);
    document.querySelectorAll(".company-email").forEach(el => el.textContent = config.email);
    document.querySelectorAll(".company-address").forEach(el => el.textContent = config.address);

    // Link/Hrefs Upgrades
    document.querySelectorAll(".company-phone-link").forEach(el => {
        el.setAttribute("href", `tel:${config.phoneRaw}`);
    });

    document.querySelectorAll(".company-email-link").forEach(el => {
        el.setAttribute("href", `mailto:${config.email}`);
    });

    // WhatsApp Live Links
    const encodedMsg = encodeURIComponent(config.whatsappMessage);
    const whatsappUrl = `https://wa.me/${config.whatsappRaw}?text=${encodedMsg}`;
    document.querySelectorAll(".company-whatsapp-link").forEach(el => {
        el.setAttribute("href", whatsappUrl);
    });

    // Google Map Source Replacement
    const mapEl = document.querySelector(".company-map");
    if (mapEl) {
        mapEl.setAttribute("src", config.googleMapsEmbed);
    }

    // Social Media Links Setup
    const socials = config.socials;
    document.querySelectorAll(".social-fb").forEach(el => el.setAttribute("href", socials.facebook));
    document.querySelectorAll(".social-tw").forEach(el => el.setAttribute("href", socials.twitter));
    document.querySelectorAll(".social-ig").forEach(el => el.setAttribute("href", socials.instagram));
    document.querySelectorAll(".social-in").forEach(el => el.setAttribute("href", socials.linkedin));
}

/* ==========================================================================
   2. Sticky Header & Responsive Mobile Navigation Drawer
   ========================================================================== */
function initNavigation() {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Sticky Header Scroll Event
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        highlightActiveSection();
    });

    // Mobile Hamburger Menu Click
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const toggleIcon = menuToggle.querySelector("i");
        if (navMenu.classList.contains("active")) {
            toggleIcon.className = "fa-solid fa-xmark";
        } else {
            toggleIcon.className = "fa-solid fa-bars";
        }
    });

    // Close Menu on Nav Link Click (Support Smooth Scrolling)
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            navMenu.classList.remove("active");
            menuToggle.querySelector("i").className = "fa-solid fa-bars";
        });
    });

    // Highlight Navigation link based on window viewport scroll location
    function highlightActiveSection() {
        let scrollPosition = window.scrollY + 100; // Offset for sticky navbar

        navLinks.forEach(link => {
            const sectionId = link.getAttribute("href");
            if (sectionId && sectionId.startsWith("#")) {
                const section = document.querySelector(sectionId);
                if (section) {
                    const top = section.offsetTop;
                    const height = section.offsetHeight;

                    if (scrollPosition >= top && scrollPosition < top + height) {
                        navLinks.forEach(item => item.classList.remove("active"));
                        link.classList.add("active");
                    }
                }
            }
        });
    }
}

/* ==========================================================================
   3. Swipeable Testimonial Slider / Carousel Logic
   ========================================================================== */
function initTestimonialSlider() {
    const track = document.getElementById("testimonial-track");
    const slides = Array.from(track.children);
    const prevBtn = document.getElementById("slider-prev");
    const nextBtn = document.getElementById("slider-next");
    const dotsContainer = document.getElementById("slider-dots");
    const dots = Array.from(dotsContainer.children);

    let currentIndex = 0;
    let autoPlayTimer = null;

    // Transition to index
    function moveToSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update Dots
        dots.forEach(dot => dot.classList.remove("active"));
        dots[currentIndex].classList.add("active");
        
        // Reset Autoplay timer on manual interactions
        resetAutoplay();
    }

    // Set Up Arrow Listeners
    prevBtn.addEventListener("click", () => moveToSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => moveToSlide(currentIndex + 1));

    // Set Up Dot Indicators
    dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => moveToSlide(idx));
    });

    // Auto Play System
    function startAutoplay() {
        autoPlayTimer = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, 6000); // Transitions slide every 6 seconds
    }

    function resetAutoplay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            startAutoplay();
        }
    }

    startAutoplay();

    // Basic Touch Swipe Support for Mobile Screens
    let startX = 0;
    track.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
        let endX = e.changedTouches[0].clientX;
        if (startX - endX > 50) {
            moveToSlide(currentIndex + 1); // Swipe Left -> Next Slide
        } else if (endX - startX > 50) {
            moveToSlide(currentIndex - 1); // Swipe Right -> Prev Slide
        }
    }, { passive: true });
}

/* ==========================================================================
   4. Frequently Asked Questions (FAQ) Accordion Toggle
   ========================================================================== */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const header = item.querySelector(".faq-header");
        const body = item.querySelector(".faq-body");

        header.addEventListener("click", () => {
            const isActive = item.classList.contains("active");

            // Close all other active items first for pure accordion feeling
            faqItems.forEach(otherItem => {
                otherItem.classList.remove("active");
                otherItem.querySelector(".faq-body").style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add("active");
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });
}

/* ==========================================================================
   5. PM Surya Ghar - Live Solar Savings Calculator
   ========================================================================== */
function initSolarCalculator() {
    const billSelector = document.getElementById("monthly-bill");
    
    // Display elements
    const systemSizeEl = document.getElementById("calc-system-size");
    const totalCostEl = document.getElementById("calc-total-cost");
    const subsidyEl = document.getElementById("calc-subsidy");
    const netCostEl = document.getElementById("calc-net-cost");
    const savingsEl = document.getElementById("calc-savings");

    function calculateSavings() {
        if (typeof URJA_CONFIG === 'undefined') return;

        const billCategory = parseInt(billSelector.value);
        const rules = URJA_CONFIG.subsidyRules;
        const avgCostPerKw = URJA_CONFIG.averageCostPerKw;
        const savingsPerKw = URJA_CONFIG.savingsPerKwPerMonth;

        let systemSize = 2; // Default system capacity in kW
        
        // Map Monthly bill range directly to highly optimal solar size
        switch(billCategory) {
            case 1:
                systemSize = 1;
                break;
            case 2:
                systemSize = 2;
                break;
            case 3:
                systemSize = 3;
                break;
            case 5:
                systemSize = 5;
                break;
            case 10:
                systemSize = 10;
                break;
            default:
                systemSize = 2;
        }

        // Calculate Cost Elements
        const totalEstimatedCost = systemSize * avgCostPerKw;
        
        // Scheme Subsidy Calculations
        let subsidyAmount = 0;
        if (systemSize === 1) {
            subsidyAmount = rules[1];
        } else if (systemSize === 2) {
            subsidyAmount = rules[2];
        } else if (systemSize >= 3) {
            subsidyAmount = rules[3]; // Max subsidy capped at 3kW value (Rs 78,000)
        }

        const netInvestment = totalEstimatedCost - subsidyAmount;
        const estimatedMonthlySavings = systemSize * savingsPerKw;

        // Animate DOM text replacements for clean feeling
        animateTextCount(systemSizeEl, `${systemSize} kW`);
        animateTextCount(totalCostEl, `₹ ${totalEstimatedCost.toLocaleString('en-IN')}`);
        animateTextCount(subsidyEl, `₹ ${subsidyAmount.toLocaleString('en-IN')}`);
        animateTextCount(netCostEl, `₹ ${netInvestment.toLocaleString('en-IN')}`);
        animateTextCount(savingsEl, `₹ ${estimatedMonthlySavings.toLocaleString('en-IN')} / Month`);
    }

    // Help Helper to flash highlight element value transitions
    function animateTextCount(element, newValue) {
        element.style.opacity = 0;
        element.style.transform = "translateY(5px)";
        
        setTimeout(() => {
            element.textContent = newValue;
            element.style.opacity = 1;
            element.style.transform = "translateY(0)";
            element.style.transition = "opacity 0.2s ease, transform 0.2s ease";
        }, 150);
    }

    // Attach Event Listeners
    billSelector.addEventListener("change", calculateSavings);
    
    // Initial run
    calculateSavings();
}

/* ==========================================================================
   6. Contact Form Processing & Interactive WhatsApp deep link
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const modal = document.getElementById("success-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const whatsappBtn = document.getElementById("modal-whatsapp-btn");

    if (!form || !modal) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Capture user input details
        const name = document.getElementById("form-name").value.trim();
        const phone = document.getElementById("form-phone").value.trim();
        const email = document.getElementById("form-email").value.trim() || "N/A";
        const systemSize = document.getElementById("form-system-size").value;
        const address = document.getElementById("form-address").value.trim();
        const msg = document.getElementById("form-message").value.trim() || "None";

        // Validate Mobile Numbers (Indian Standard 10-digits validation)
        if (!/^[6-9]\d{9}$/.test(phone)) {
            alert("Please enter a valid 10-digit Indian mobile number.");
            return;
        }

        // Custom Whatsapp Text Builder for deep linking
        const customMessage = `*New Solar Installation Inquiry*\n\n` +
            `*Name:* ${name}\n` +
            `*Phone:* ${phone}\n` +
            `*Email:* ${email}\n` +
            `*Rooftop Space/Size:* ${systemSize}\n` +
            `*Address:* ${address}\n` +
            `*Inquiry Details:* ${msg}\n\n` +
            `*Submitted via Website Form.*`;

        const whatsappNumber = URJA_CONFIG.whatsappRaw;
        const encodedUrlMsg = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
        
        // Dynamically update success modal WhatsApp link
        whatsappBtn.setAttribute("href", encodedUrlMsg);

        // Show Beautiful success modal popup
        modal.classList.add("active");

        // Clear Form inputs
        form.reset();
    });

    // Close Button Action inside the popup
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    // Close modal when clicking outside contents box
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });
}

/* ==========================================================================
   7. Scroll Reveal Animations (Using IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
    const revealItems = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    // Unobserve element once animated once
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // Triggers when 15% of target height is visible in viewport
            rootMargin: "0px 0px -50px 0px" // Triggers slightly before section meets screen bottom
        });

        revealItems.forEach(item => {
            revealObserver.observe(item);
        });
    } else {
        // Fallback for older browsers: show elements immediately
        revealItems.forEach(item => {
            item.classList.add("active");
        });
    }
}
