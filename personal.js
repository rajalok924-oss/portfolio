"use strict";

/* =====================================
   PORTFOLIO CONFIGURATION
===================================== */

const portfolioConfig = {
    name: "Alok Kumar",
    college: "LNCT Jabalpur",
    degree: "B.Tech Computer Science & Engineering",
    batch: "2024–2028",
    cgpa: "7.2",
    board: "BSEB",
    class12: "76.8%",
    class10: "69%"
};

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

/* =====================================
   DOM READY
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeTheme();
    initializeNavigation();
    initializeTyping();
    initializeScrollEffects();
    initializeChatbot();
    initializeContactForm();
    initializeWelcomePopup();
    initializeBackToTop();
    initializeCurrentYear();

});

/* =====================================
   THEME SWITCHING
===================================== */

function initializeTheme() {

    const themeBtn = document.getElementById("themeBtn");

    if (!themeBtn) return;

    const savedTheme = localStorage.getItem("alokPortfolioTheme");

    const systemPrefersLight = window.matchMedia(
        "(prefers-color-scheme: light)"
    ).matches;

    const initialTheme = savedTheme ||
        (systemPrefersLight ? "light" : "dark");

    applyTheme(initialTheme);

    themeBtn.addEventListener("click", () => {

        const isLight = document.body.classList.contains("light-mode");

        const newTheme = isLight ? "dark" : "light";

        applyTheme(newTheme);

        localStorage.setItem("alokPortfolioTheme", newTheme);

    });

}

function applyTheme(theme) {

    const themeBtn = document.getElementById("themeBtn");

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    document.documentElement.style.colorScheme =
        isLight ? "light" : "dark";

    if (themeBtn) {

        themeBtn.textContent = isLight ? "☀️" : "🌙";

        themeBtn.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        themeBtn.title = isLight ? "Dark Mode" : "Light Mode";

    }

}

/* =====================================
   MOBILE NAVIGATION
===================================== */

function initializeNavigation() {

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (!menuBtn || !navLinks) return;

    function closeMenu() {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute("aria-label", "Open navigation");

        menuBtn.textContent = "☰";

    }

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuBtn.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") closeMenu();

    });

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) closeMenu();

    });

}

/* =====================================
   ADVANCED TYPING ANIMATION
===================================== */

function initializeTyping() {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const words = [
        "Frontend Developer",
        "Web Developer",
        "Programmer",
        "CSE Student",
        "Problem Solver"
    ];

    if (prefersReducedMotion) {

        typingElement.textContent = words[0];
        return;

    }

    let wordIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeText() {

        const currentWord = words[wordIndex];

        if (isDeleting) {

            characterIndex--;

        } else {

            characterIndex++;

        }

        typingElement.textContent = currentWord.substring(
            0,
            characterIndex
        );

        let delay = isDeleting ? 55 : 105;

        if (!isDeleting && characterIndex === currentWord.length) {

            delay = 1800;
            isDeleting = true;

        } else if (isDeleting && characterIndex === 0) {

            isDeleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            delay = 350;

        }

        window.setTimeout(typeText, delay);

    }

    typeText();

}

/* =====================================
   SCROLL EFFECTS
===================================== */

function initializeScrollEffects() {

    const header = document.getElementById("header");

    const progress = document.getElementById("scrollProgress");

    const sections = document.querySelectorAll("main section[id]");

    const navLinks = document.querySelectorAll(".nav-link");

    let ticking = false;

    function updateScroll() {

        const scrollTop = window.scrollY;

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollableHeight > 0
            ? (scrollTop / scrollableHeight) * 100
            : 0;

        if (progress) {

            progress.style.width = `${Math.min(100, percentage)}%`;

        }

        if (header) {

            header.classList.toggle("scrolled", scrollTop > 30);

        }

        let currentSection = "home";

        sections.forEach(section => {

            if (scrollTop >= section.offsetTop - 150) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

        ticking = false;

    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(updateScroll);

            ticking = true;

        }

    }, { passive: true });

    window.addEventListener("resize", updateScroll);

    updateScroll();

    initializeRevealAnimations();

}

/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

function initializeRevealAnimations() {

    const elements = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"
    });

    elements.forEach(element => {

        observer.observe(element);

    });

    document.body.classList.add("js-ready");

}

/* =====================================
   BACK TO TOP
===================================== */

function initializeBackToTop() {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    function updateButton() {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 500
        );

    }

    window.addEventListener("scroll", updateButton, {
        passive: true
    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });

    });

    updateButton();

}

/* =====================================
   PORTFOLIO CHATBOT
   RULE-BASED ASSISTANT
===================================== */

function initializeChatbot() {

    const chatToggle = document.getElementById("chatToggle");
    const chatBox = document.getElementById("chatBox");
    const closeChat = document.getElementById("closeChat");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    if (
        !chatToggle ||
        !chatBox ||
        !closeChat ||
        !chatForm ||
        !chatInput ||
        !chatMessages
    ) return;

    function openChat() {

        chatBox.hidden = false;

        chatToggle.setAttribute("aria-expanded", "true");

        chatInput.focus();

    }

    function closeChatbox() {

        chatBox.hidden = true;

        chatToggle.setAttribute("aria-expanded", "false");

        chatToggle.focus();

    }

    chatToggle.addEventListener("click", () => {

        if (chatBox.hidden) {

            openChat();

        } else {

            closeChatbox();

        }

    });

    closeChat.addEventListener("click", closeChatbox);

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && !chatBox.hidden) {

            closeChatbox();

        }

    });

    function appendMessage(message, type) {

        const messageElement = document.createElement("p");

        messageElement.className =
            type === "user" ? "user-message" : "bot-message";

        messageElement.textContent = message;

        chatMessages.appendChild(messageElement);

        // Limit message history for performance
        while (chatMessages.children.length > 60) {

            chatMessages.removeChild(chatMessages.firstElementChild);

        }

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }

    function getBotResponse(question) {

        const text = question.toLowerCase().trim();

        if (/^(hi|hello|hey|hii|namaste)\b/.test(text)) {

            return `Hello! 👋 Welcome to ${portfolioConfig.name}'s portfolio. You can ask about education, projects, skills and core subjects.`;

        }

        if (
            text.includes("12th") ||
            text.includes("class 12") ||
            text.includes("intermediate")
        ) {

            return `Alok completed Class 12 through ${portfolioConfig.board} with ${portfolioConfig.class12} marks.`;

        }

        if (
            text.includes("10th") ||
            text.includes("class 10") ||
            text.includes("matric")
        ) {

            return `Alok completed Class 10 through ${portfolioConfig.board} with ${portfolioConfig.class10} marks.`;

        }

        if (
            text.includes("education") ||
            text.includes("college") ||
            text.includes("degree") ||
            text.includes("cgpa") ||
            text.includes("qualification")
        ) {

            return `${portfolioConfig.name} is pursuing ${portfolioConfig.degree} at ${portfolioConfig.college} (${portfolioConfig.batch}). Current CGPA: ${portfolioConfig.cgpa}. Class 12: ${portfolioConfig.class12} and Class 10: ${portfolioConfig.class10}, both through BSEB.`;

        }

        if (
            text.includes("skill") ||
            text.includes("technology") ||
            text.includes("programming language")
        ) {

            return "Alok's technical skills include C, C++, Data Structures & Algorithms, HTML5, CSS3, JavaScript, PHP and Web Development.";

        }

        if (
            text.includes("project") ||
            text.includes("portfolio") ||
            text.includes("demo")
        ) {

            return "Alok's featured projects are Student Management System, Online Examination System and Personal Portfolio Website. Visit the Projects section to explore their demos.";

        }

        if (
            text.includes("oops") ||
            text.includes("oop") ||
            text.includes("object oriented")
        ) {

            return "Alok studies Object-Oriented Programming, including classes, objects, inheritance, polymorphism, encapsulation and abstraction.";

        }

        if (
            text.includes("dbms") ||
            text.includes("database") ||
            text.includes("sql")
        ) {

            return "Alok's DBMS knowledge includes SQL, joins, normalization, database keys and transactions.";

        }

        if (
            text.includes("operating system") ||
            text.includes("deadlock") ||
            text.includes("cpu scheduling")
        ) {

            return "Alok studies Operating Systems concepts such as processes, threads, CPU scheduling, deadlocks and memory management.";

        }

        if (
            text.includes("network") ||
            text.includes("tcp") ||
            text.includes("osi")
        ) {

            return "Alok's Computer Networks topics include OSI Model, TCP/IP, HTTP, DNS and IP addressing.";

        }

        if (
            text.includes("core") ||
            text.includes("subject")
        ) {

            return "Alok's four core CS subjects are OOPs, DBMS, Operating Systems and Computer Networks.";

        }

        if (
            text.includes("contact") ||
            text.includes("email") ||
            text.includes("hire")
        ) {

            return "You can reach Alok through the Contact section of this portfolio. The contact form can open your email application to send a message.";

        }

        if (
            text.includes("location") ||
            text.includes("address") ||
            text.includes("where")
        ) {

            return "Alok lists Patna, Bihar, India as his location and studies at LNCT Jabalpur.";

        }

        if (
            text.includes("resume") ||
            text.includes("cv")
        ) {

            return "You can download Alok's resume using the Download Resume button in the Home section.";

        }

        return "I can help you learn about Alok's education, technical skills, projects, OOPs, DBMS, Operating Systems and Computer Networks. Try asking about one of these topics!";

    }

    function sendMessage(question) {

        const message = question.trim();

        if (!message) return;

        appendMessage(message, "user");

        const response = getBotResponse(message);

        appendMessage(response, "bot");

        chatInput.value = "";

        chatInput.focus();

    }

    chatForm.addEventListener("submit", event => {

        event.preventDefault();

        sendMessage(chatInput.value);

    });

    document.querySelectorAll("[data-question]").forEach(button => {

        button.addEventListener("click", () => {

            sendMessage(button.dataset.question);

        });

    });

}

/* =====================================
   CONTACT FORM
===================================== */

function initializeContactForm() {

    const form = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (!form || !formStatus) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!form.checkValidity()) {

            form.reportValidity();
            return;

        }

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {

            formStatus.textContent = "Please fill in all fields.";
            return;

        }

        if (portfolioEmail === "your-email@example.com") {

            formStatus.textContent =
                "Contact email is not configured yet. Please update portfolioEmail in personal.js.";

            return;

        }

        const subject = encodeURIComponent(
            `Portfolio Contact from ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        const mailtoLink =
            `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;

        formStatus.textContent =
            "Your email application should open with the message ready to send.";

    });

}

/* =====================================
   PREMIUM WELCOME POPUP
===================================== */

function initializeWelcomePopup() {

    const popup = document.getElementById("welcomePopup");
    const closeBtn = document.getElementById("closeWelcome");
    const exploreBtn = document.getElementById("explorePortfolio");

    if (!popup || !closeBtn || !exploreBtn) return;

    let previousFocus = null;

    function openPopup() {

        previousFocus = document.activeElement;

        popup.hidden = false;

        document.body.classList.add("modal-open");

        closeBtn.focus();

    }

    function closePopup() {

        popup.hidden = true;

        document.body.classList.remove("modal-open");

        if (previousFocus && previousFocus.isConnected) {

            previousFocus.focus();

        }

    }

    closeBtn.addEventListener("click", closePopup);

    exploreBtn.addEventListener("click", closePopup);

    popup.addEventListener("click", event => {

        if (event.target === popup) {

            closePopup();

        }

    });

    document.addEventListener("keydown", event => {

        if (popup.hidden) return;

        if (event.key === "Escape") {

            closePopup();
            return;

        }

        if (event.key === "Tab") {

            const focusable = [
                closeBtn,
                exploreBtn
            ];

            const currentIndex = focusable.indexOf(document.activeElement);

            if (event.shiftKey && currentIndex <= 0) {

                event.preventDefault();
                exploreBtn.focus();

            } else if (!event.shiftKey && currentIndex === focusable.length - 1) {

                event.preventDefault();
                closeBtn.focus();

            }

        }

    });

    // Show once per browser tab session.
    try {

        if (!sessionStorage.getItem("alokWelcomeShown")) {

            openPopup();

            sessionStorage.setItem("alokWelcomeShown", "true");

        }

    } catch (error) {

        // Storage can be unavailable in some browser modes.
        openPopup();

    }

}

/* =====================================
   FOOTER YEAR
===================================== */

function initializeCurrentYear() {

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

}

/* =====================================
   CONTACT EMAIL CONFIGURATION
   REPLACE WITH YOUR ACTUAL EMAIL
===================================== */

const portfolioEmail = "rajalok924@example.com";
