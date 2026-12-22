/* ==========================================
   PERSONAL PORTFOLIO WEBSITE
   Developer: Alok Kumar
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. TYPING ANIMATION
    // ======================================

    const typingText = document.getElementById("typing-text");

    const words = [
        "Frontend Developer",
        "Web Designer",
        "B.Tech CSE Student",
        "Programmer",
        "Problem Solver"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typingEffect() {
        if (!typingText) return;

        const currentWord = words[wordIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, charIndex);

        let speed = isDeleting ? 60 : 120;

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            speed = 1500;
        }

        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typingEffect, speed);
    }

    typingEffect();


    // ======================================
    // 2. DARK / LIGHT MODE
    // ======================================

    const themeToggle =
        document.getElementById("theme-toggle");

    function updateThemeButton() {
        if (!themeToggle) return;

        const isLight =
            document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight ? "🌙" : "☀️";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );
    }

    // Load saved theme

    try {
        const savedTheme =
            localStorage.getItem("portfolio-theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            const theme =
                document.body.classList.contains("light-mode")
                    ? "light"
                    : "dark";

            try {
                localStorage.setItem("portfolio-theme", theme);
            } catch (error) {
                console.warn("Could not save theme.");
            }

            updateThemeButton();
        });
    }


    // ======================================
    // 3. MOBILE NAVIGATION
    // ======================================

    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");

    function closeMobileMenu() {
        if (!menuBtn || !navLinks) return;

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    }

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.toggle("active");

            menuBtn.textContent = isOpen ? "✕" : "☰";

            menuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Close menu after clicking links

        document.querySelectorAll(".nav-links a")
            .forEach(link => {

                link.addEventListener("click", () => {
                    closeMobileMenu();
                });

            });

        // Close menu on Escape

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });
    }


    // ======================================
    // 4. SMOOTH SCROLLING
    // ======================================

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.getElementById(
                targetId.substring(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion.matches ? "auto" : "smooth",
                block: "start"
            });

            closeMobileMenu();
        });

    });


    // ======================================
    // 5. ACTIVE NAVBAR HIGHLIGHT
    // ======================================

    const sections =
        document.querySelectorAll("main section[id]");

    const navigationLinks =
        document.querySelectorAll(".nav-links a[href^='#']");

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top;

            if (sectionTop <= 160) {
                currentSection = section.id;
            }

        });

        navigationLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                "#" + currentSection;

            link.classList.toggle("active-link", isActive);

        });
    }

    window.addEventListener("scroll", updateActiveNav, {
        passive: true
    });

    updateActiveNav();


    // ======================================
    // 6. SCROLL REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(
        ".about-card, .skill-card, .education-card, .project-card, .contact-container"
    );

    if ("IntersectionObserver" in window && !reduceMotion.matches) {

        revealElements.forEach(element => {
            element.classList.add("reveal");
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px 30px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }


    // ======================================
    // 7. SKILLS PROGRESS ANIMATION
    // ======================================

    const skillBars =
        document.querySelectorAll(".progress-bar");

    if ("IntersectionObserver" in window) {

        const skillObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("animate-skill");

                        observer.unobserve(entry.target);
                    }

                });

            },
            { threshold: 0.3 }
        );

        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });

    }


    // ======================================
    // 8. CONTACT FORM VALIDATION
    // ======================================

    const contactForm =
        document.getElementById("contact-form");

    const formStatus =
        document.getElementById("form-status");

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const message =
                document.getElementById("message").value.trim();

            formStatus.textContent = "";

            // Validate empty fields

            if (!name || !email || !message) {

                formStatus.textContent =
                    "❌ Please fill all fields.";

                return;
            }

            // Validate email address

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formStatus.textContent =
                    "❌ Please enter a valid email address.";

                return;
            }

            // Replace with your actual email

            const portfolioEmail =
                "your-email@example.com";

            const subject = encodeURIComponent(
                "Portfolio Contact from " + name
            );

            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            const mailtoLink =
                `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;

            window.location.href = mailtoLink;

            formStatus.textContent =
                "✅ Email app opening. Please send the message from there.";
        });

    }


    // ======================================
    // 9. BACK TO TOP BUTTON
    // ======================================

    const backToTop = document.createElement("button");

    backToTop.type = "button";
    backToTop.id = "backToTop";
    backToTop.textContent = "↑";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    document.body.appendChild(backToTop);

    function toggleBackToTop() {

        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", toggleBackToTop, {
        passive: true
    });

    toggleBackToTop();

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reduceMotion.matches ? "auto" : "smooth"
        });

    });


    // ======================================
    // 10. PROJECT CARD INTERACTIONS
    // ======================================

    const projectCards =
        document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("project-hover");

        });

        card.addEventListener("mouseleave", () => {

            card.classList.remove("project-hover");

        });

    });

});