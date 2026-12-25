"use strict";

/* =========================================
   ALOK KUMAR PORTFOLIO
   ADVANCED JAVASCRIPT
========================================= */

/* =========================================
   PORTFOLIO INFORMATION
========================================= */

const portfolioData = {
    name: "Alok Kumar",
    college: "LNCT Jabalpur",
    degree: "B.Tech Computer Science & Engineering",
    batch: "2024–2028",
    cgpa: "7.2",
    location: "Patna, Bihar",
    board: "BSEB",
    class12: "76.8%",
    class10: "69%",
    skills: [
        "C",
        "C++",
        "DSA",
        "HTML5",
        "CSS3",
        "JavaScript",
        "PHP",
        "Web Development"
    ],
    coreSubjects: [
        "OOPs",
        "DBMS",
        "Operating Systems",
        "Computer Networks"
    ],
    projects: [
        "Student Management System",
        "Online Examination System",
        "Personal Portfolio Website"
    ]
};

/* =========================================
   CONTACT EMAIL
   REPLACE WITH YOUR ACTUAL EMAIL
========================================= */

const portfolioEmail = "rajalok924@gmail.com";

/* =========================================
   ACCESSIBILITY SETTINGS
========================================= */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

/* =========================================
   DOM INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeTheme();
    initializeMobileMenu();
    initializeTypingAnimation();
    initializeScrollProgress();
    initializeActiveNavigation();
    initializeScrollReveal();
    initializeBackToTop();
    initializeChatbot();
    initializeContactForm();
    initializeWelcomePopup();
    initializeFooterYear();

});


/* =========================================
   DARK / LIGHT MODE
========================================= */

function initializeTheme() {

    const themeBtn = document.getElementById("themeBtn");

    if (!themeBtn) return;

    let savedTheme = null;

    try {

        savedTheme = localStorage.getItem("alokPortfolioTheme");

    } catch (error) {

        savedTheme = null;

    }

    const systemPrefersLight = window.matchMedia(
        "(prefers-color-scheme: light)"
    ).matches;

    const initialTheme =
        savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : systemPrefersLight
                ? "light"
                : "dark";

    applyTheme(initialTheme);

    themeBtn.addEventListener("click", () => {

        const isLight = document.body.classList.contains(
            "light-mode"
        );

        const nextTheme = isLight ? "dark" : "light";

        applyTheme(nextTheme);

        try {

            localStorage.setItem(
                "alokPortfolioTheme",
                nextTheme
            );

        } catch (error) {

            // Theme still works without storage.

        }

    });

}

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle(
        "light-mode",
        isLight
    );

    document.documentElement.style.colorScheme =
        isLight ? "light" : "dark";

    const themeBtn = document.getElementById("themeBtn");

    if (themeBtn) {

        themeBtn.textContent = isLight ? "☀️" : "🌙";

        themeBtn.setAttribute(
            "aria-label",
            isLight
                ? "Switch to dark mode"
                : "Switch to light mode"
        );

        themeBtn.title = isLight
            ? "Dark Mode"
            : "Light Mode";

    }

}


/* =========================================
   MOBILE NAVIGATION MENU
========================================= */

function initializeMobileMenu() {

    const menuBtn = document.getElementById("menuBtn");

    const navLinks = document.getElementById("navLinks");

    if (!menuBtn || !navLinks) return;

    function closeMenu() {

        navLinks.classList.remove("open");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

        menuBtn.setAttribute(
            "aria-label",
            "Open menu"
        );

        menuBtn.textContent = "☰";

    }

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

        menuBtn.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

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

        if (window.innerWidth > 1050) {

            closeMenu();

        }

    });

}


/* =========================================
   ADVANCED TYPING ANIMATION
========================================= */

function initializeTypingAnimation() {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const typingWords = [
        "Frontend Developer",
        "Web Developer",
        "Programmer",
        "CSE Student",
        "Problem Solver"
    ];

    if (reducedMotion) {

        typingElement.textContent = typingWords[0];

        return;

    }

    let wordIndex = 0;

    let characterIndex = 0;

    let isDeleting = false;

    function typeText() {

        const currentWord = typingWords[wordIndex];

        if (isDeleting) {

            characterIndex--;

        } else {

            characterIndex++;

        }

        typingElement.textContent = currentWord.substring(
            0,
            characterIndex
        );

        let typingSpeed = isDeleting ? 55 : 100;

        if (
            !isDeleting &&
            characterIndex === currentWord.length
        ) {

            typingSpeed = 1800;

            isDeleting = true;

        } else if (
            isDeleting &&
            characterIndex === 0
        ) {

            isDeleting = false;

            wordIndex = (
                wordIndex + 1
            ) % typingWords.length;

            typingSpeed = 350;

        }

        window.setTimeout(
            typeText,
            typingSpeed
        );

    }

    typeText();

}


/* =========================================
   SCROLL PROGRESS BAR
========================================= */

function initializeScrollProgress() {

    const progressBar = document.getElementById(
        "scrollProgress"
    );

    const header = document.getElementById("header");

    let ticking = false;

    function updateScroll() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const scrollPercentage = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        if (progressBar) {

            progressBar.style.width =
                `${Math.min(100, Math.max(0, scrollPercentage))}%`;

        }

        if (header) {

            header.classList.toggle(
                "scrolled",
                scrollTop > 30
            );

        }

        ticking = false;

    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(
                updateScroll
            );

            ticking = true;

        }

    }, {
        passive: true
    });

    window.addEventListener(
        "resize",
        updateScroll
    );

    updateScroll();

}


/* =========================================
   ACTIVE NAVIGATION
========================================= */

function initializeActiveNavigation() {

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".nav-link"
    );

    function updateActiveLink() {

        const scrollPosition = window.scrollY;

        let activeSection = "home";

        sections.forEach(section => {

            if (
                scrollPosition >=
                section.offsetTop - 160
            ) {

                activeSection = section.id;

            }

        });

        navigationLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                `#${activeSection}`;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveLink,
        {
            passive: true
        }
    );

    window.addEventListener(
        "resize",
        updateActiveLink
    );

    updateActiveLink();

}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

function initializeScrollReveal() {

    const revealElements = document.querySelectorAll(
        ".reveal"
    );

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

        return;

    }

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    revealElements.forEach(element => {

        observer.observe(element);

    });

    document.body.classList.add(
        "js-ready"
    );

}


/* =========================================
   BACK TO TOP BUTTON
========================================= */

function initializeBackToTop() {

    const backToTopBtn = document.getElementById(
        "backToTop"
    );

    if (!backToTopBtn) return;

    function updateButton() {

        backToTopBtn.classList.toggle(
            "show",
            window.scrollY > 450
        );

    }

    window.addEventListener(
        "scroll",
        updateButton,
        {
            passive: true
        }
    );

    backToTopBtn.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion
                    ? "auto"
                    : "smooth"
            });

        }
    );

    updateButton();

}


/* =========================================
   INTERACTIVE PORTFOLIO CHATBOT
========================================= */

function initializeChatbot() {

    const chatToggle = document.getElementById(
        "chatToggle"
    );

    const chatBox = document.getElementById(
        "chatBox"
    );

    const closeChat = document.getElementById(
        "closeChat"
    );

    const chatForm = document.getElementById(
        "chatForm"
    );

    const chatInput = document.getElementById(
        "chatInput"
    );

    const chatMessages = document.getElementById(
        "chatMessages"
    );

    if (
        !chatToggle ||
        !chatBox ||
        !closeChat ||
        !chatForm ||
        !chatInput ||
        !chatMessages
    ) {

        return;

    }

    function openChatbox() {

        chatBox.hidden = false;

        chatToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        chatInput.focus();

    }

    function closeChatbox() {

        chatBox.hidden = true;

        chatToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        chatToggle.focus();

    }

    chatToggle.addEventListener(
        "click",
        () => {

            if (chatBox.hidden) {

                openChatbox();

            } else {

                closeChatbox();

            }

        }
    );

    closeChat.addEventListener(
        "click",
        closeChatbox
    );

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                !chatBox.hidden
            ) {

                closeChatbox();

            }

        }
    );

    function addMessage(messageText, sender) {

        const messageElement = document.createElement(
            "p"
        );

        messageElement.className =
            sender === "user"
                ? "user-message"
                : "bot-message";

        messageElement.textContent =
            messageText;

        chatMessages.appendChild(
            messageElement
        );

        while (
            chatMessages.children.length > 60
        ) {

            chatMessages.firstElementChild.remove();

        }

        chatMessages.scrollTop =
            chatMessages.scrollHeight;

    }

    function getBotResponse(question) {

        const text = question
            .toLowerCase()
            .trim();

        /* Greetings */

        if (
            /^(hi|hello|hey|hii|namaste)\b/.test(text)
        ) {

            return `Hello! 👋 Welcome to ${portfolioData.name}'s portfolio. Ask me about education, technical skills, projects or core subjects.`;

        }

        /* Class 12 */

        if (
            text.includes("12th") ||
            text.includes("class 12") ||
            text.includes("intermediate")
        ) {

            return `Alok completed Class 12 through ${portfolioData.board} with ${portfolioData.class12} marks.`;

        }

        /* Class 10 */

        if (
            text.includes("10th") ||
            text.includes("class 10") ||
            text.includes("matric")
        ) {

            return `Alok completed Class 10 through ${portfolioData.board} with ${portfolioData.class10} marks.`;

        }

        /* Education */

        if (
            text.includes("education") ||
            text.includes("college") ||
            text.includes("degree") ||
            text.includes("cgpa") ||
            text.includes("qualification")
        ) {

            return `${portfolioData.name} is pursuing ${portfolioData.degree} at ${portfolioData.college} (${portfolioData.batch}). Current CGPA: ${portfolioData.cgpa}. Class 12: ${portfolioData.class12}, Class 10: ${portfolioData.class10}, both through BSEB.`;

        }

        /* Skills */

        if (
            text.includes("skill") ||
            text.includes("technology") ||
            text.includes("programming language")
        ) {

            return `Alok's technical skills include ${portfolioData.skills.join(", ")}.`;

        }

        /* Projects */

        if (
            text.includes("project") ||
            text.includes("demo")
        ) {

            return `Alok's featured projects are ${portfolioData.projects.join(", ")}. Visit the Projects section to explore them.`;

        }

        /* OOPs */

        if (
            text.includes("oops") ||
            text.includes("oop") ||
            text.includes("object oriented")
        ) {

            return "Alok studies Object-Oriented Programming concepts such as classes, objects, inheritance, polymorphism, encapsulation and abstraction.";

        }

        /* DBMS */

        if (
            text.includes("dbms") ||
            text.includes("database") ||
            text.includes("sql")
        ) {

            return "Alok's DBMS knowledge includes SQL, joins, normalization, database keys and transactions.";

        }

        /* Operating Systems */

        if (
            text.includes("operating system") ||
            text.includes("deadlock") ||
            text.includes("cpu scheduling")
        ) {

            return "Alok studies Operating Systems concepts such as processes, threads, CPU scheduling, deadlocks and memory management.";

        }

        /* Computer Networks */

        if (
            text.includes("network") ||
            text.includes("tcp") ||
            text.includes("osi")
        ) {

            return "Alok's Computer Networks topics include OSI Model, TCP/IP, HTTP, DNS and IP addressing.";

        }

        /* Core Subjects */

        if (
            text.includes("core") ||
            text.includes("subject")
        ) {

            return `Alok's four core Computer Science subjects are ${portfolioData.coreSubjects.join(", ")}.`;

        }

        /* Contact */

        if (
            text.includes("contact") ||
            text.includes("email") ||
            text.includes("hire")
        ) {

            return "You can contact Alok through the Contact section of this portfolio. The form prepares an email in your email application.";

        }

        /* Location */

        if (
            text.includes("location") ||
            text.includes("address")
        ) {

            return `Alok lists ${portfolioData.location} as his location and studies at ${portfolioData.college}.`;

        }

        /* Resume */

        if (
            text.includes("resume") ||
            text.includes("cv")
        ) {

            return "You can download Alok's resume using the Download Resume button in the Home section.";

        }

        /* Default Answer */

        return "I can help you learn about Alok's education, skills, projects, OOPs, DBMS, Operating Systems and Computer Networks. Try asking about one of these topics!";

    }

    function sendMessage(question) {

        const message = question.trim();

        if (!message) return;

        addMessage(
            message,
            "user"
        );

        const response = getBotResponse(
            message
        );

        addMessage(
            response,
            "bot"
        );

        chatInput.value = "";

        chatInput.focus();

    }

    chatForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            sendMessage(
                chatInput.value
            );

        }
    );

    document.querySelectorAll(
        "[data-question]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                sendMessage(
                    button.dataset.question
                );

            }
        );

    });

}


/* =========================================
   CONTACT FORM
========================================= */

function initializeContactForm() {

    const form = document.getElementById(
        "contactForm"
    );

    const formStatus = document.getElementById(
        "formStatus"
    );

    if (!form || !formStatus) return;

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            if (!form.checkValidity()) {

                form.reportValidity();

                return;

            }

            const name = document.getElementById(
                "name"
            ).value.trim();

            const email = document.getElementById(
                "email"
            ).value.trim();

            const message = document.getElementById(
                "message"
            ).value.trim();

            if (
                !name ||
                !email ||
                !message
            ) {

                formStatus.textContent =
                    "Please complete all fields.";

                return;

            }

            if (
                portfolioEmail ===
                "your-email@example.com"
            ) {

                formStatus.textContent =
                    "Please configure your email address in personal.js.";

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

        }
    );

}


/* =========================================
   PREMIUM WELCOME POPUP
========================================= */

function initializeWelcomePopup() {

    const popup = document.getElementById(
        "welcomePopup"
    );

    const closeBtn = document.getElementById(
        "closeWelcome"
    );

    const exploreBtn = document.getElementById(
        "explorePortfolio"
    );

    if (
        !popup ||
        !closeBtn ||
        !exploreBtn
    ) {

        return;

    }

    let previousFocus = null;

    function openPopup() {

        previousFocus = document.activeElement;

        popup.hidden = false;

        document.body.classList.add(
            "modal-open"
        );

        closeBtn.focus();

    }

    function closePopup() {

        popup.hidden = true;

        document.body.classList.remove(
            "modal-open"
        );

        if (
            previousFocus &&
            previousFocus.isConnected
        ) {

            previousFocus.focus();

        }

    }

    closeBtn.addEventListener(
        "click",
        closePopup
    );

    exploreBtn.addEventListener(
        "click",
        closePopup
    );

    popup.addEventListener(
        "click",
        event => {

            if (
                event.target === popup
            ) {

                closePopup();

            }

        }
    );

    document.addEventListener(
        "keydown",
        event => {

            if (popup.hidden) return;

            if (event.key === "Escape") {

                closePopup();

                return;

            }

            if (event.key === "Tab") {

                if (
                    event.shiftKey &&
                    document.activeElement === closeBtn
                ) {

                    event.preventDefault();

                    exploreBtn.focus();

                } else if (
                    !event.shiftKey &&
                    document.activeElement === exploreBtn
                ) {

                    event.preventDefault();

                    closeBtn.focus();

                }

            }

        }
    );

    /* Show popup once per browser tab session */

    try {

        if (
            !sessionStorage.getItem(
                "alokWelcomeShown"
            )
        ) {

            openPopup();

            sessionStorage.setItem(
                "alokWelcomeShown",
                "true"
            );

        }

    } catch (error) {

        openPopup();

    }

}


/* =========================================
   DYNAMIC FOOTER YEAR
========================================= */

function initializeFooterYear() {

    const yearElement = document.getElementById(
        "currentYear"
    );

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

}
