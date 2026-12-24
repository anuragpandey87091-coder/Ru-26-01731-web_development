// 1. Dynamic Footer Year
document.getElementById("currentYear").textContent = new Date().getFullYear();

// 2. Accessibility: Light / Dark Theme Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "🌙 Dark" : "☀️ Light";
});

// 3. Accessibility: Font Size Toggle
const fontToggle = document.getElementById("fontToggle");
fontToggle.addEventListener("click", () => {
    document.body.classList.toggle("large-font");
});

// 4. Interactive Skill Category Filter
const tabButtons = document.querySelectorAll(".tab-btn");
const skillTiles = document.querySelectorAll(".skill-tile");

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        skillTiles.forEach((tile) => {
            if (filter === "all" || tile.getAttribute("data-category") === filter) {
                tile.style.display = "block";
            } else {
                tile.style.display = "none";
            }
        });
    });
});

// 5. One-Click Copy Email Feature
const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("anuragpandey87091@gmail.com");
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
    }, 2000);
});

// 6. Contact Form Submission Feedback
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const senderName = document.getElementById("senderName").value.trim();
    formFeedback.textContent = `Thanks ${senderName}! Your message has been sent to Anurag Pandey.`;
    contactForm.reset();
});

// 7. Smooth Scroll Reveal Observer
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.12 });

revealElements.forEach((el) => observer.observe(el));