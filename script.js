// =========================
// TRAZO ADS V2 - SCRIPT
// =========================

// Tema dark/light
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const themeIcon = themeToggle?.querySelector("i");

const savedTheme = localStorage.getItem("theme") || "dark";
root.setAttribute("data-theme", savedTheme);

if (themeIcon) {
    themeIcon.className = savedTheme === "dark" ? "ri-moon-line" : "ri-sun-line";
}

themeToggle?.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);

    if (themeIcon) {
        themeIcon.className = nextTheme === "dark" ? "ri-moon-line" : "ri-sun-line";
    }
});

// Navbar ao scroll
const siteHeader = document.getElementById("siteHeader");

window.addEventListener("scroll", () => {
    if (!siteHeader) return;

    if (window.scrollY > 30) {
        siteHeader.classList.add("scrolled");
    } else {
        siteHeader.classList.remove("scrolled");
    }
});

// Linhas do hero reagindo ao mouse
const hero = document.querySelector(".hero");
const lines = document.querySelector(".hero-lines");

if (hero && lines) {
    hero.addEventListener("mousemove", (event) => {
        const rect = hero.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const moveX = (x / rect.width - 0.5) * 36;
        const moveY = (y / rect.height - 0.5) * 24;

        lines.style.setProperty("--mouse-x", `${moveX}px`);
        lines.style.setProperty("--mouse-y", `${moveY}px`);
    });

    hero.addEventListener("mouseleave", () => {
        lines.style.setProperty("--mouse-x", "0px");
        lines.style.setProperty("--mouse-y", "0px");
    });
}

// Reveal suave no scroll
const revealElements = document.querySelectorAll(
    ".section-header, .service-card, .pricing-card, .project-card, .process-step, .faq-list details, .final-cta-content, .contact-info, .contact-form"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealOnScroll = () => {
    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 80) {
            element.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Formulário
const contactForm = document.querySelector(".contact-form");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const business = document.getElementById("business")?.value.trim();
    const service = document.getElementById("service")?.value;
    const message = document.getElementById("message")?.value.trim();

    const phone = "5561993318757";

    const text = `
    Olá, quero um orçamento com a Trazo ADS.

    Nome: ${name || "Não informado"}
    Empresa: ${business || "Não informado"}
    Interesse: ${service || "Não informado"}
    Mensagem: ${message || "Não informado"}
  `.trim();

    const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");
});