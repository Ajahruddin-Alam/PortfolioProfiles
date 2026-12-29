const loader = document.getElementById("loader");

function hideLoader() {
    if (loader) loader.remove();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hideLoader, { once: true });
} else {
    hideLoader();
}

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => menu.classList.remove("active"));
    });
}

function typeLoop(element, phrases) {
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        element.textContent = phrases[0];
        return;
    }

    let phraseIndex = 0;
    let characterCount = 0;
    let deleting = false;

    function update() {
        characterCount += deleting ? -1 : 1;

        let delay = deleting ? 45 : 85;
        if (!deleting && characterCount === phrases[phraseIndex].length) {
            deleting = true;
            delay = 1100;
        } else if (deleting && characterCount === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            characterCount = 1;
            delay = 85;
        }

        element.textContent = phrases[phraseIndex].slice(0, characterCount);
        window.setTimeout(update, delay);
    }

    update();
}

typeLoop(document.querySelector(".auto"), [
    "Full Stack Developer",
    "Automation Engineer",
    "Game Developer",
    "Dashboard Developer",
    "System Administrator"
]);
typeLoop(document.querySelector(".auto1"), [
    "Full Stack Developer",
    "Automation Engineer",
    "Game Developer",
    "Dashboard Developer",
    "System Administrator"
]);

const skillBars = document.querySelectorAll(".skill-progress");
let skillsAnimated = false;

function animateSkills() {
    if (skillsAnimated) return;
    skillsAnimated = true;

    skillBars.forEach((bar, index) => {
        const width = bar.getAttribute("data-width") || "0%";
        const target = Number.parseInt(width, 10);
        window.setTimeout(() => {
            bar.style.width = width;

            const percentText = bar.closest(".skill-card")?.querySelector(".percent");
            if (!percentText || !Number.isFinite(target)) return;

            let count = 0;
            const counter = window.setInterval(() => {
                count = Math.min(count + 1, target);
                percentText.textContent = `${count}%`;
                if (count >= target) window.clearInterval(counter);
            }, 15);
        }, index * 150);
    });
}

const skillsSection = document.querySelector(".progress-div");
if (skillsSection && skillBars.length) {
    if ("IntersectionObserver" in window) {
        const skillsObserver = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                animateSkills();
                skillsObserver.disconnect();
            }
        }, { threshold: 0.4 });
        skillsObserver.observe(skillsSection);
    } else {
        animateSkills();
    }
}

const servicesTrack = document.querySelector(".services-track");
if (servicesTrack) {
    Array.from(servicesTrack.children).forEach(card => {
        servicesTrack.appendChild(card.cloneNode(true));
    });
}

const revealElements = document.querySelectorAll(".project-card, .services-box, .skill-card");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -120px 0px" });

    revealElements.forEach(element => revealObserver.observe(element));
} else {
    revealElements.forEach(element => element.classList.add("active"));
}

function toggleSkills() {
    const fullContent = document.getElementById("fullContent");
    const button = document.getElementById("readMoreBtn");
    if (!fullContent || !button) return;

    const expanded = fullContent.classList.toggle("active");
    button.innerText = expanded ? "Show Less" : "Explore More";
}

function openModal() {
    window.alert("Thank you for your interest! Please contact me through WhatsApp or Contact Form.");
}

const hireButton = document.getElementById("hireButton");
if (hireButton) {
    hireButton.addEventListener("click", openModal);
}

const readMoreButton = document.getElementById("readMoreBtn");
if (readMoreButton) {
    readMoreButton.addEventListener("click", toggleSkills);
}

window.Tawk_API = window.Tawk_API || {};
window.Tawk_LoadStart = new Date();
const tawkScript = document.createElement("script");
tawkScript.async = true;
tawkScript.src = "https://embed.tawk.to/66fa45d74cbc4814f7e0d04f/1i90q1l4h";
tawkScript.charset = "UTF-8";
tawkScript.crossOrigin = "anonymous";
document.head.appendChild(tawkScript);
