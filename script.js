// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when clicking a navigation link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Dynamic copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Admission form (frontend demo only)
const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

admissionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = admissionForm.elements.studentName.value.trim();

    formMessage.textContent =
        `Thank you, ${studentName}! Your form is working. ` +
        `This demo does not save or send your enquiry yet.`;

    formMessage.style.color = "#d4af63";

    admissionForm.reset();
});

// Reveal animation when sections appear
const revealElements = document.querySelectorAll(
    ".course-card, .faculty-card, .result-box, .testimonial-card, .about-content"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => observer.observe(element));
// ============================
// HERO BANNER SLIDER
// ============================

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".banner-dot");
const prevBanner = document.getElementById("bannerPrev");
const nextBanner = document.getElementById("bannerNext");

let currentBanner = 0;
let bannerTimer;

function showBanner(index) {
    heroSlides[currentBanner].classList.remove("active");
    heroDots[currentBanner].classList.remove("active");

    currentBanner = (index + heroSlides.length) % heroSlides.length;

    heroSlides[currentBanner].classList.add("active");
    heroDots[currentBanner].classList.add("active");
}

function nextBannerSlide() {
    showBanner(currentBanner + 1);
}

function previousBannerSlide() {
    showBanner(currentBanner - 1);
}

function startBannerAutoSlide() {
    clearInterval(bannerTimer);
    bannerTimer = setInterval(nextBannerSlide, 5000);
}

nextBanner.addEventListener("click", () => {
    nextBannerSlide();
    startBannerAutoSlide();
});

prevBanner.addEventListener("click", () => {
    previousBannerSlide();
    startBannerAutoSlide();
});

heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showBanner(index);
        startBannerAutoSlide();
    });
});

startBannerAutoSlide();