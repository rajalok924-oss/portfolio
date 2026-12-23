/* ==========================================
   ALOK KUMAR - PROFESSIONAL PORTFOLIO
   COMPLETE JAVASCRIPT
========================================== */

"use strict";

/* ==========================================
   1. DARK / LIGHT MODE
========================================== */

const themeBtn = document.getElementById("themeBtn");

function updateThemeIcon() {
    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

// Load saved theme
try {
    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light");
    }
} catch (error) {
    console.warn("Theme preference could not be loaded.");
}

updateThemeIcon();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const selectedTheme =
        document.body.classList.contains("light")
            ? "light"
            : "dark";

    try {
        localStorage.setItem("portfolioTheme", selectedTheme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

    updateThemeIcon();
});


/* ==========================================
   2. MOBILE NAVIGATION MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.setAttribute("aria-expanded", "false");

function closeMenu() {
    navLinks.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
}

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});


/* ==========================================
   3. PROFESSIONAL TYPING ANIMATION
========================================== */

const typingElement = document.getElementById("typing");

const typingWords = [
    "Frontend Developer",
    "Web Developer",
    "C++ Programmer",
    "DSA Enthusiast",
    "Software Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingAnimation() {
    const currentWord = typingWords[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let typingSpeed = isDeleting ? 55 : 105;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typingSpeed = 1500;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;

        wordIndex =
            (wordIndex + 1) % typingWords.length;

        typingSpeed = 400;
    }

    setTimeout(typingAnimation, typingSpeed);
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingElement.textContent = typingWords[0];
} else {
    typingAnimation();
}


/* ==========================================
   4. SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");

                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("active");
    });
}


/* ==========================================
   5. ACTIVE NAVIGATION ON SCROLL
========================================== */

const sections = document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll("#navLinks a");

function updateActiveNavigation() {
    const position = window.scrollY + 150;

    let currentSection = "home";

    sections.forEach(section => {
        if (position >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    navigationLinks.forEach(link => {
        const isActive =
            link.getAttribute("href") ===
            "#" + currentSection;

        link.classList.toggle("active-link", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();


/* ==========================================
   6. SMOOTH SCROLLING
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

        history.replaceState(null, "", targetId);
    });
});


/* ==========================================
   7. CONTACT FORM VALIDATION
========================================== */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill all the fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (message.length < 10) {
        alert("Please write a message of at least 10 characters.");
        return;
    }

    // IMPORTANT:
    // Replace this with your real email.
    const portfolioEmail = "rajalok924@example.com";

    if (portfolioEmail === "your-email@example.com") {
        alert(
            "Contact form setup is incomplete. " +
            "Please add your own email address in script.js."
        );
        return;
    }

    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const emailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailtoLink =
        `mailto:${portfolioEmail}?subject=${subject}&body=${emailBody}`;

    // Opens the visitor's default email application.
    // This does not automatically send the email.
    window.location.href = mailtoLink;
});


/* ==========================================
   8. PORTFOLIO CHATBOT
========================================== */

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const closeChat = document.getElementById("closeChat");

const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");


/* OPEN CHATBOT */

function openChatbot() {
    chatBox.classList.add("open");

    chatToggle.setAttribute("aria-expanded", "true");

    chatInput.focus();
}


/* CLOSE CHATBOT */

function closeChatbot() {
    chatBox.classList.remove("open");

    chatToggle.setAttribute("aria-expanded", "false");

    chatToggle.focus();
}

chatToggle.setAttribute("aria-expanded", "false");
chatToggle.setAttribute("aria-controls", "chatBox");

chatToggle.addEventListener("click", () => {
    if (chatBox.classList.contains("open")) {
        closeChatbot();
    } else {
        openChatbot();
    }
});

closeChat.addEventListener("click", closeChatbot);

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        chatBox.classList.contains("open")
    ) {
        closeChatbot();
    }
});


/* ==========================================
   9. CHATBOT MESSAGE FUNCTION
========================================== */

function addChatMessage(text, messageType) {
    const messageElement = document.createElement("p");

    messageElement.className =
        messageType === "user"
            ? "user-message"
            : "bot-message";

    // Safe text rendering
    messageElement.textContent = text;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* ==========================================
   10. CHATBOT KNOWLEDGE BASE
========================================== */

function getBotResponse(question) {
    const text = question.toLowerCase().trim();

    // GREETINGS
    if (
        /\b(hi|hello|hey|namaste)\b/.test(text)
    ) {
        return "Hello! 👋 Welcome to Alok Kumar's portfolio. You can ask me about his skills, projects, education, or core subjects.";
    }

    // TECHNICAL SKILLS
    if (
        text.includes("skill") ||
        text.includes("technology") ||
        text.includes("programming language")
    ) {
        return "Alok's technical skills include C, C++, DSA, Web Development, HTML, CSS, JavaScript, and PHP.";
    }

    // OOPs
    if (
        text.includes("oops") ||
        text.includes("oop") ||
        text.includes("object oriented")
    ) {
        return "OOPs stands for Object-Oriented Programming. Its key concepts include Classes, Objects, Inheritance, Encapsulation, Abstraction, and Polymorphism.";
    }

    // DBMS
    if (
        text.includes("dbms") ||
        text.includes("database")
    ) {
        return "DBMS stands for Database Management System. Important topics include SQL, Joins, Keys, Normalization, and Transactions.";
    }

    // OPERATING SYSTEM
    if (
        text.includes("operating system") ||
        text === "os"
    ) {
        return "Operating Systems cover Process Management, Threads, CPU Scheduling, Deadlocks, and Memory Management.";
    }

    // COMPUTER NETWORK
    if (
        text.includes("computer network") ||
        text.includes("networking") ||
        text === "cn"
    ) {
        return "Computer Networks includes the OSI Model, TCP/IP, HTTP, DNS, and IP Addressing.";
    }

    // CORE SUBJECTS
    if (
        text.includes("core subject") ||
        text.includes("cs subject")
    ) {
        return "Alok's four core CS subjects are OOPs, DBMS, Operating System, and Computer Networks.";
    }

    // PROJECTS
    if (
        text.includes("project") ||
        text.includes("work")
    ) {
        return "Alok's portfolio includes Student Management System, Online Examination System, and Personal Portfolio Website. Visit the Projects section to see them.";
    }

    // EDUCATION
    if (
        text.includes("education") ||
        text.includes("college") ||
        text.includes("btech") ||
        text.includes("degree")
    ) {
        return "Alok is pursuing B.Tech at LNCT, Jabalpur, with a 2024–2028 academic batch.";
    }

    // LOCATION
    if (
        text.includes("location") ||
        text.includes("address") ||
        text.includes("where")
    ) {
        return "Alok is from Patna, Bihar, India.";
    }

    // RESUME
    if (
        text.includes("resume") ||
        text.includes("cv")
    ) {
        return "You can download Alok's resume by clicking the Download Resume button in the Home section.";
    }

    // CONTACT
    if (
        text.includes("contact") ||
        text.includes("email") ||
        text.includes("hire")
    ) {
        return "You can contact Alok using the Contact section of this portfolio website.";
    }

    // NAME
    if (
        text.includes("name") ||
        text.includes("who is alok")
    ) {
        return "His name is Alok Kumar. He is a B.Tech student interested in Frontend Development, Programming, and Software Development.";
    }

    // DEFAULT RESPONSE
    return "I'm Alok's portfolio assistant. 🤖 Ask me about technical skills, projects, education, OOPs, DBMS, Operating Systems, Computer Networks, resume, or contact information.";
}


/* ==========================================
   11. SEND CHAT MESSAGE
========================================== */

function sendChatMessage() {
    const userQuestion = chatInput.value.trim();

    if (!userQuestion) return;

    // Prevent excessively long messages
    if (userQuestion.length > 500) {
        addChatMessage(
            "Please enter a question under 500 characters.",
            "bot"
        );
        return;
    }

    addChatMessage(userQuestion, "user");

    chatInput.value = "";

    const botReply = getBotResponse(userQuestion);

    addChatMessage(botReply, "bot");
}


/* SEND BUTTON */

sendChat.addEventListener("click", sendChatMessage);


/* ENTER KEY */

chatInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        sendChatMessage();
    }
});


/* ==========================================
   12. CHATBOT QUICK SUGGESTIONS
========================================== */

const quickQuestions = [
    "Technical Skills",
    "Core Subjects",
    "Projects",
    "Education"
];

const quickQuestionContainer = document.createElement("div");

quickQuestionContainer.className = "quick-questions";

quickQuestionContainer.style.display = "flex";
quickQuestionContainer.style.flexWrap = "wrap";
quickQuestionContainer.style.gap = "8px";
quickQuestionContainer.style.padding = "8px 12px";

quickQuestions.forEach(question => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = question;

    button.style.padding = "7px 10px";
    button.style.border = "1px solid var(--border)";
    button.style.borderRadius = "15px";
    button.style.background = "var(--bg-secondary)";
    button.style.color = "var(--text)";
    button.style.fontSize = "11px";

    button.addEventListener("click", () => {
        chatInput.value = question;

        sendChatMessage();
    });

    quickQuestionContainer.appendChild(button);
});

const chatInputContainer =
    document.querySelector(".chat-input");

chatBox.insertBefore(
    quickQuestionContainer,
    chatInputContainer
);


/* ==========================================
   13. SCROLL TO TOP BUTTON
========================================== */

// Create scroll-to-top button dynamically
const scrollTopBtn = document.createElement("button");

scrollTopBtn.type = "button";
scrollTopBtn.textContent = "↑";
scrollTopBtn.title = "Back to top";

scrollTopBtn.setAttribute("aria-label", "Back to top");

scrollTopBtn.style.position = "fixed";
scrollTopBtn.style.bottom = "100px";
scrollTopBtn.style.right = "30px";
scrollTopBtn.style.width = "45px";
scrollTopBtn.style.height = "45px";
scrollTopBtn.style.border = "none";
scrollTopBtn.style.borderRadius = "50%";
scrollTopBtn.style.background = "var(--gradient)";
scrollTopBtn.style.color = "#ffffff";
scrollTopBtn.style.fontSize = "23px";
scrollTopBtn.style.cursor = "pointer";
scrollTopBtn.style.zIndex = "1000";
scrollTopBtn.style.boxShadow =
    "0 5px 20px rgba(56,189,248,0.25)";

scrollTopBtn.hidden = true;

document.body.appendChild(scrollTopBtn);

function updateScrollTopButton() {
    scrollTopBtn.hidden = window.scrollY < 400;
}

window.addEventListener(
    "scroll",
    updateScrollTopButton,
    { passive: true }
);

updateScrollTopButton();

scrollTopBtn.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });
});


/* ==========================================
   14. INITIALIZATION COMPLETE
========================================== */

console.log("Alok Kumar Portfolio JavaScript Loaded Successfully!");
