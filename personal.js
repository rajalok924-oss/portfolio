/* ==========================================
   ALOK KUMAR - PREMIUM PORTFOLIO
   COMPLETE JAVASCRIPT
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       ELEMENTS
    ====================================== */

    const body = document.body;

    const themeBtn = document.getElementById("themeBtn");
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    const typingElement = document.getElementById("typing");

    const contactForm = document.getElementById("contactForm");

    const chatToggle = document.getElementById("chatToggle");
    const closeChat = document.getElementById("closeChat");
    const chatBox = document.getElementById("chatBox");
    const chatMessages = document.getElementById("chatMessages");
    const chatInput = document.getElementById("chatInput");
    const sendChat = document.getElementById("sendChat");

    const welcomePopup = document.getElementById("welcomePopup");
    const closeWelcome = document.getElementById("closeWelcome");
    const explorePortfolio = document.getElementById("explorePortfolio");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ======================================
       1. DARK / LIGHT MODE
    ====================================== */

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    if (savedTheme === "light") {
        body.classList.add("light");
    }

    function updateThemeButton() {

        if (!themeBtn) return;

        const isLight = body.classList.contains("light");

        themeBtn.textContent = isLight ? "☀️" : "🌙";

        themeBtn.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );
    }

    updateThemeButton();

    themeBtn?.addEventListener("click", () => {

        body.classList.toggle("light");

        const theme = body.classList.contains("light")
            ? "light"
            : "dark";

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
            console.warn("Theme could not be saved.");
        }

        updateThemeButton();
    });


    /* ======================================
       2. MOBILE MENU
    ====================================== */

    function closeMobileMenu() {

        if (!navLinks || !menuBtn) return;

        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    }

    if (menuBtn && navLinks) {

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-controls", "navLinks");

        menuBtn.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuBtn.textContent = isOpen ? "✕" : "☰";
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        });
    }


    /* ======================================
       3. TYPING ANIMATION
    ====================================== */

    const typingWords = [
        "Frontend Developer",
        "Web Developer",
        "C++ Programmer",
        "DSA Enthusiast",
        "Software Developer"
    ];

    if (typingElement) {

        if (reducedMotion) {

            typingElement.textContent = typingWords[0];

        } else {

            let wordIndex = 0;
            let charIndex = 0;
            let deleting = false;

            function typeText() {

                const word = typingWords[wordIndex];

                charIndex += deleting ? -1 : 1;

                typingElement.textContent = word.substring(
                    0,
                    charIndex
                );

                let speed = deleting ? 55 : 105;

                if (!deleting && charIndex === word.length) {

                    deleting = true;
                    speed = 1600;

                } else if (deleting && charIndex === 0) {

                    deleting = false;
                    wordIndex = (wordIndex + 1) % typingWords.length;
                    speed = 450;
                }

                setTimeout(typeText, speed);
            }

            typeText();
        }
    }


    /* ======================================
       4. SCROLL REVEAL
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if (reducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    } else {

        body.classList.add("js-ready");

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.08
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }


    /* ======================================
       5. CARD ENTRANCE ANIMATION
    ====================================== */

    const cards = document.querySelectorAll(
        ".technical-card, .core-card, .project-card"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        const cardObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.animate(
                            [
                                {
                                    opacity: 0,
                                    transform: "translateY(35px) scale(0.96)"
                                },
                                {
                                    opacity: 1,
                                    transform: "translateY(0) scale(1)"
                                }
                            ],
                            {
                                duration: 650,
                                easing: "cubic-bezier(0.22, 1, 0.36, 1)"
                            }
                        );

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.15
            }
        );

        cards.forEach(card => {
            cardObserver.observe(card);
        });
    }


    /* ======================================
       6. ACTIVE NAVIGATION
    ====================================== */

    const navigationLinks = document.querySelectorAll(
        'nav ul a[href^="#"]'
    );

    const sections = document.querySelectorAll("section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";
        const position = window.scrollY + 160;

        sections.forEach(section => {

            if (position >= section.offsetTop) {
                currentSection = section.id;
            }
        });

        navigationLinks.forEach(link => {

            const active =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active-link", active);
        });
    }


    /* ======================================
       7. SCROLL PROGRESS BAR
    ====================================== */

    const progressBar = document.createElement("div");

    progressBar.id = "scrollProgress";

    Object.assign(progressBar.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "0%",
        height: "4px",
        background: "linear-gradient(90deg,#38bdf8,#6366f1,#a855f7)",
        zIndex: "99999",
        pointerEvents: "none"
    });

    body.appendChild(progressBar);

    function updateProgress() {

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? (window.scrollY / scrollHeight) * 100
            : 0;

        progressBar.style.width =
            `${Math.min(100, Math.max(0, progress))}%`;
    }


    /* ======================================
       8. SCROLL TO TOP
    ====================================== */

    const scrollTopBtn = document.createElement("button");

    scrollTopBtn.type = "button";
    scrollTopBtn.textContent = "↑";
    scrollTopBtn.setAttribute("aria-label", "Scroll to top");

    Object.assign(scrollTopBtn.style, {
        position: "fixed",
        bottom: "105px",
        right: "30px",
        width: "48px",
        height: "48px",
        border: "none",
        borderRadius: "50%",
        background: "linear-gradient(135deg,#38bdf8,#6366f1)",
        color: "#fff",
        fontSize: "24px",
        cursor: "pointer",
        zIndex: "1500",
        boxShadow: "0 8px 25px rgba(56,189,248,.3)"
    });

    scrollTopBtn.hidden = true;

    body.appendChild(scrollTopBtn);

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    function updateScrollTop() {
        scrollTopBtn.hidden = window.scrollY < 350;
    }


    /* ======================================
       9. SCROLL EVENTS
    ====================================== */

    let ticking = false;

    function handleScroll() {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {

            updateActiveNavigation();
            updateProgress();
            updateScrollTop();

            ticking = false;
        });
    }

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    window.addEventListener("resize", handleScroll);

    handleScroll();


    /* ======================================
       10. BUTTON RIPPLE EFFECT
    ====================================== */

    if (!reducedMotion) {

        document.querySelectorAll(".btn").forEach(button => {

            button.addEventListener("click", event => {

                const rect = button.getBoundingClientRect();

                const diameter = Math.max(
                    rect.width,
                    rect.height
                ) * 2;

                const ripple = document.createElement("span");

                Object.assign(ripple.style, {
                    position: "absolute",
                    width: `${diameter}px`,
                    height: `${diameter}px`,
                    left: `${event.clientX - rect.left - diameter / 2}px`,
                    top: `${event.clientY - rect.top - diameter / 2}px`,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,.3)",
                    pointerEvents: "none"
                });

                button.appendChild(ripple);

                const animation = ripple.animate(
                    [
                        { transform: "scale(0)", opacity: 1 },
                        { transform: "scale(1)", opacity: 0 }
                    ],
                    {
                        duration: 650,
                        easing: "ease-out"
                    }
                );

                animation.onfinish = () => ripple.remove();
            });
        });
    }


    /* ======================================
       11. 3D CARD TILT
    ====================================== */

    const canTilt =
        !reducedMotion &&
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

    if (canTilt) {

        cards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateY = ((x / rect.width) - 0.5) * 7;
                const rotateX = (0.5 - (y / rect.height)) * 7;

                card.style.transform = `
                    perspective(900px)
                    translateY(-8px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                `;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }


    /* ======================================
       12. CONTACT FORM
    ====================================== */

    if (contactForm) {

        const formStatus = document.createElement("p");

        formStatus.setAttribute("role", "status");
        formStatus.style.marginTop = "12px";

        contactForm.appendChild(formStatus);

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();
                return;
            }

            const name = document.getElementById("name")?.value.trim();
            const email = document.getElementById("email")?.value.trim();
            const message = document.getElementById("message")?.value.trim();

            if (!name || !email || !message) {

                formStatus.textContent = "Please complete all fields.";
                return;
            }

            const recipient = "your-email@example.com";

            const subject = encodeURIComponent(
                `Portfolio Contact from ${name}`
            );

            const bodyText = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            formStatus.textContent =
                "Your email application will open. Please send the email to complete your message.";

            formStatus.style.color = "var(--primary)";

            window.location.href =
                `mailto:${recipient}?subject=${subject}&body=${bodyText}`;
        });
    }


    /* ======================================
       13. CHATBOT KNOWLEDGE
    ====================================== */

    const chatbotKnowledge = [
        {
            keywords: ["hello", "hi", "hey", "namaste"],
            answer:
                "Hello! 👋 Welcome to Alok Kumar's portfolio. Ask me about skills, projects, education or contact."
        },
        {
            keywords: ["skill", "skills", "technology", "programming"],
            answer:
                "Alok's skills include C, C++, DSA, HTML, CSS, JavaScript, PHP and Web Development."
        },
        {
            keywords: ["project", "projects", "portfolio"],
            answer:
                "Alok's projects include Student Management System, Online Examination System and Personal Portfolio Website."
        },
        {
            keywords: ["education", "college", "degree", "lnct"],
            answer:
                "Alok Kumar is pursuing B.Tech at LNCT Jabalpur, batch 2024–2028."
        },
        {
            keywords: ["dsa", "algorithm"],
            answer:
                "DSA means Data Structures and Algorithms. Alok practices DSA and programming."
        },
        {
            keywords: ["oops", "oop", "object oriented"],
            answer:
                "OOPs includes Classes, Objects, Inheritance, Encapsulation, Abstraction and Polymorphism."
        },
        {
            keywords: ["dbms", "database", "sql"],
            answer:
                "DBMS topics include SQL, Joins, Normalization, Keys and Transactions."
        },
        {
            keywords: ["operating system", "thread", "process"],
            answer:
                "Operating System topics include processes, threads, scheduling, deadlocks and memory management."
        },
        {
            keywords: ["network", "tcp", "http", "dns"],
            answer:
                "Computer Networks includes OSI Model, TCP/IP, HTTP, DNS and IP Addressing."
        },
        {
            keywords: ["contact", "email", "hire"],
            answer:
                "You can contact Alok using the Contact section of this website."
        },
        {
            keywords: ["location", "patna", "bihar"],
            answer:
                "Alok Kumar is based in Patna, Bihar."
        },
        {
            keywords: ["about", "alok", "who"],
            answer:
                "Alok Kumar is a B.Tech student and aspiring Software Developer interested in frontend development and programming."
        }
    ];


    /* ======================================
       14. CHATBOT OPEN / CLOSE
    ====================================== */

    function openChat() {

        if (!chatBox) return;

        chatBox.classList.add("open");

        chatToggle?.setAttribute("aria-expanded", "true");

        chatInput?.focus();
    }

    function closeChatBox() {

        if (!chatBox) return;

        chatBox.classList.remove("open");

        chatToggle?.setAttribute("aria-expanded", "false");

        chatToggle?.focus();
    }

    chatToggle?.addEventListener("click", () => {

        if (chatBox?.classList.contains("open")) {
            closeChatBox();
        } else {
            openChat();
        }
    });

    closeChat?.addEventListener("click", closeChatBox);

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            chatBox?.classList.contains("open")
        ) {
            closeChatBox();
        }
    });


    /* ======================================
       15. CHATBOT MESSAGES
    ====================================== */

    function addChatMessage(text, sender = "bot") {

        if (!chatMessages) return;

        const message = document.createElement("p");

        message.className =
            sender === "user"
                ? "user-message"
                : "bot-message";

        message.textContent = text;

        chatMessages.appendChild(message);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        if (!reducedMotion) {

            message.animate(
                [
                    { opacity: 0, transform: "translateY(12px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ],
                {
                    duration: 300,
                    easing: "ease-out"
                }
            );
        }
    }

    function getBotResponse(question) {

        const normalized = question
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, " ")
            .replace(/\s+/g, " ")
            .trim();

        const words = normalized.split(" ");

        for (const item of chatbotKnowledge) {

            const match = item.keywords.some(keyword => {

                return keyword.includes(" ")
                    ? normalized.includes(keyword)
                    : words.includes(keyword);
            });

            if (match) {
                return item.answer;
            }
        }

        return "🤖 Ask me about Alok's skills, projects, education, DSA, OOPs, DBMS or contact information.";
    }

    let replyPending = false;

    function sendChatMessage() {

        if (!chatInput || replyPending) return;

        const question = chatInput.value.trim();

        if (!question) return;

        addChatMessage(question, "user");

        chatInput.value = "";
        replyPending = true;

        if (sendChat) {
            sendChat.disabled = true;
        }

        setTimeout(() => {

            addChatMessage(getBotResponse(question), "bot");

            replyPending = false;

            if (sendChat) {
                sendChat.disabled = false;
            }

        }, reducedMotion ? 0 : 450);
    }

    sendChat?.addEventListener("click", sendChatMessage);

    chatInput?.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();
            sendChatMessage();
        }
    });


    /* ======================================
       16. CHATBOT QUICK QUESTIONS
    ====================================== */

    if (chatMessages && chatInput) {

        const quickQuestions = [
            "Skills",
            "Projects",
            "Education",
            "Contact"
        ];

        const container = document.createElement("div");

        container.className = "quick-questions";

        Object.assign(container.style, {
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "15px"
        });

        quickQuestions.forEach(question => {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = question;

            Object.assign(button.style, {
                padding: "7px 10px",
                borderRadius: "20px",
                border: "1px solid var(--border)",
                background: "var(--bg-secondary)",
                color: "var(--text)",
                fontSize: "12px"
            });

            button.addEventListener("click", () => {

                chatInput.value = question;
                sendChatMessage();
            });

            container.appendChild(button);
        });

        chatMessages.appendChild(container);
    }


    /* ======================================
       17. PREMIUM WELCOME POPUP
    ====================================== */

    let previousFocus = null;

    function showWelcomePopup() {

        if (!welcomePopup) return;

        previousFocus = document.activeElement;

        welcomePopup.hidden = false;

        body.style.overflow = "hidden";

        closeWelcome?.focus();
    }

    function hideWelcomePopup() {

        if (!welcomePopup) return;

        welcomePopup.hidden = true;

        body.style.overflow = "";

        previousFocus?.focus?.();
    }

    if (welcomePopup) {
        showWelcomePopup();
    }

    closeWelcome?.addEventListener(
        "click",
        hideWelcomePopup
    );

    explorePortfolio?.addEventListener(
        "click",
        hideWelcomePopup
    );

    welcomePopup?.addEventListener("click", event => {

        if (event.target === welcomePopup) {
            hideWelcomePopup();
        }
    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            welcomePopup &&
            !welcomePopup.hidden
        ) {
            hideWelcomePopup();
        }
    });


    /* ======================================
       18. SMOOTH INTERNAL LINKS
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.getElementById(
                href.substring(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

            history.replaceState(null, "", href);
        });
    });


    /* ======================================
       INITIALIZATION
    ====================================== */

    console.log(
        "🚀 Alok Kumar Premium Portfolio Loaded!"
    );

});
