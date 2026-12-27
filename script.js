
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Language switching
const languageButtons = document.querySelectorAll(".lang-btn");

function changeLanguage(language) {
    // Change text
    document.querySelectorAll("[data-en][data-fi]").forEach(element => {
        element.textContent = element.getAttribute(`data-${language}`);
    });

    // Change CV links
    document.querySelectorAll("[data-en-href][data-fi-href]").forEach(link => {
        link.href = link.getAttribute(`data-${language}-href`);
    });

    // Update active language button
    languageButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.getAttribute("data-lang") === language
        );
    });

    document.documentElement.lang = language;
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});
