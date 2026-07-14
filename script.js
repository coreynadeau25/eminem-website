// ===============================
// EMINEM PREMIUM WEBSITE JS
// ===============================

// Remove loading screen smoothly
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        setTimeout(() => {
            loader.style.display = "none";
        }, 2500);
    }
});

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const sections = document.querySelectorAll(".section");

const reveal = () => {
    sections.forEach(section => {
        const position = section.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if (position < screen - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
};

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "1s ease";
});

window.addEventListener("scroll", reveal);
reveal();