/* ==========================================
   EXAMPRO - ONLINE EXAMINATION SYSTEM
   Developed by Alok Kumar
========================================== */

"use strict";

/* ==========================================
   1. QUESTION BANK
========================================== */

const questionBank = {

    HTML: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Transfer Markup Language",
                "Home Tool Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which tag is used for the largest heading?",
            options: ["<h6>", "<h1>", "<head>", "<header>"],
            answer: 1
        },
        {
            question: "Which HTML tag creates a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: 1
        },
        {
            question: "Which tag is used to insert an image?",
            options: ["<picture>", "<image>", "<img>", "<src>"],
            answer: 2
        },
        {
            question: "Which attribute provides alternative text for an image?",
            options: ["title", "alt", "src", "href"],
            answer: 1
        }
    ],

    CSS: [
        {
            question: "What does CSS stand for?",
            options: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            answer: 1
        },
        {
            question: "Which property changes text color?",
            options: ["font-color", "text-color", "color", "foreground"],
            answer: 2
        },
        {
            question: "Which property controls text size?",
            options: ["font-size", "text-size", "font-style", "size"],
            answer: 0
        },
        {
            question: "Which display value enables Flexbox?",
            options: ["block", "flex", "inline", "grid"],
            answer: 1
        },
        {
            question: "Which selector targets an element with id='box'?",
            options: [".box", "#box", "box", "*box"],
            answer: 1
        }
    ],

    JavaScript: [
        {
            question: "Which keyword declares a block-scoped variable?",
            options: ["var", "let", "define", "variable"],
            answer: 1
        },
        {
            question: "Which method writes a message to the browser console?",
            options: [
                "console.log()",
                "print()",
                "document.print()",
                "alert.log()"
            ],
            answer: 0
        },
        {
            question: "Which operator checks strict equality?",
            options: ["==", "=", "===", "!="],
            answer: 2
        },
        {
            question: "Which method adds an element to the end of an array?",
            options: ["push()", "pop()", "shift()", "slice()"],
            answer: 0
        },
        {
            question: "Which method selects an element using its ID?",
            options: [
                "document.getElementById()",
                "document.querySelectorAll()",
                "document.getElementsByClassName()",
                "window.getElement()"
            ],
            answer: 0
        }
    ],

    DSA: [
        {
            question: "What does DSA stand for?",
            options: [
                "Data Structure and Algorithm",
                "Digital System Architecture",
                "Data Software Application",
                "Dynamic System Analysis"
            ],
            answer: 0
        },
        {
            question: "Which data structure follows LIFO?",
            options: ["Queue", "Stack", "Array", "Linked List"],
            answer: 1
        },
        {
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            answer: 2
        },
        {
            question: "Which data structure follows FIFO?",
            options: ["Stack", "Tree", "Queue", "Graph"],
            answer: 2
        },
        {
            question: "Which sorting algorithm has O(n log n) worst-case time complexity?",
            options: [
                "Bubble Sort",
                "Selection Sort",
                "Merge Sort",
                "Insertion Sort"
            ],
            answer: 2
        }
    ]

};

/* ==========================================
   2. GLOBAL VARIABLES
========================================== */

const $ = id => document.getElementById(id);

const EXAM_TIME = 5 * 60;

let currentQuestion = 0;
let questions = [];
let answers = [];
let reviewed = [];

let timeLeft = EXAM_TIME;
let timerInterval = null;
let deadline = 0;

let student = {
    name: "",
    roll: "",
    subject: ""
};

let examActive = false;
let examSubmitted = false;

/* ==========================================
   3. WELCOME POPUP
========================================== */

function showWelcomePopup() {

    const popup = document.createElement("dialog");

    popup.id = "welcomePopup";

    popup.setAttribute(
        "aria-labelledby",
        "welcomePopupTitle"
    );

    popup.innerHTML = `
        <div class="welcome-popup-content">

            <div class="popup-icon">🎓</div>

            <h2 id="welcomePopupTitle">
                Welcome Alok Kumar!
            </h2>

            <p class="popup-subtitle">
                Welcome to ExamPro
            </p>

            <div class="exam-wishes">

                <h3>📝 Best Wishes for Your Exams!</h3>

                <p>
                    Believe in yourself, stay focused
                    and give your best.
                </p>

                <p>
                    Keep Learning, Keep Growing
                    and Achieve Your Dreams! 🚀
                </p>

            </div>

            <button type="button"
                    id="closeWelcomePopup"
                    class="popup-start-btn">
                Let's Get Started 🚀
            </button>

            <p class="popup-footer">
                Designed & Developed by Alok Kumar
            </p>

        </div>
    `;

    const style = document.createElement("style");

    style.textContent = `
        #welcomePopup {
            width: min(90%, 450px);
            max-height: 90vh;
            margin: auto;
            padding: 0;
            border: none;
            border-radius: 24px;
            background: transparent;
            box-shadow: 0 25px 70px rgba(0,0,0,.35);
            overflow-y: auto;
        }

        #welcomePopup::backdrop {
            background: rgba(15,23,42,.75);
            backdrop-filter: blur(7px);
        }

        .welcome-popup-content {
            background: linear-gradient(
                135deg,
                #4f46e5,
                #7c3aed,
                #9333ea
            );
            padding: 40px 28px;
            text-align: center;
            color: white;
            font-family: Arial, sans-serif;
        }

        .popup-icon {
            font-size: 55px;
            margin-bottom: 15px;
            animation: popupFloat 2s infinite alternate;
        }

        .welcome-popup-content h2 {
            font-size: 28px;
            margin-bottom: 10px;
        }

        .popup-subtitle {
            font-size: 15px;
            margin-bottom: 22px;
        }

        .exam-wishes {
            border: 1px solid rgba(255,255,255,.2);
            border-radius: 16px;
            padding: 20px;
            background: rgba(255,255,255,.13);
            margin-bottom: 25px;
        }

        .exam-wishes h3 {
            font-size: 18px;
            margin-bottom: 12px;
        }

        .exam-wishes p {
            font-size: 13px;
            line-height: 1.8;
            margin-bottom: 10px;
        }

        .popup-start-btn {
            border: none;
            background: white;
            color: #4f46e5;
            border-radius: 12px;
            padding: 13px 30px;
            font-size: 14px;
            font-weight: bold;
            cursor: pointer;
            transition: .3s;
        }

        .popup-start-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(0,0,0,.2);
        }

        .popup-footer {
            margin-top: 22px;
            font-size: 11px;
            opacity: .85;
        }

        @keyframes popupFloat {
            from { transform: translateY(0); }
            to { transform: translateY(-10px); }
        }

        @media(max-width:480px) {
            .welcome-popup-content {
                padding: 30px 18px;
            }

            .welcome-popup-content h2 {
                font-size: 23px;
            }
        }

        @media(prefers-reduced-motion:reduce) {
            .popup-icon {
                animation: none;
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(popup);

    $("closeWelcomePopup").addEventListener(
        "click",
        () => popup.close()
    );

    popup.addEventListener("close", () => {
        popup.remove();
        style.remove();
    });

    popup.showModal();
}

/* ==========================================
   4. DARK / LIGHT MODE
========================================== */

function loadTheme() {

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("exampro_theme");
    } catch {
        savedTheme = null;
    }

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();
}

function updateThemeButton() {

    const dark = document.body.classList.contains("dark-mode");

    $("themeBtn").textContent = dark ? "☀️" : "🌙";

    $("themeBtn").setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode"
    );
}

$("themeBtn").addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    try {
        localStorage.setItem(
            "exampro_theme",
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light"
        );
    } catch {
        // Theme still works for this session.
    }

    updateThemeButton();
});

/* ==========================================
   5. SWITCH SECTIONS
========================================== */

function showPanel(id) {

    ["registration", "exam", "result"]
        .forEach(panel => {
            $(panel).classList.toggle(
                "hidden",
                panel !== id
            );
        });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ==========================================
   6. START EXAMINATION
========================================== */

$("registrationForm").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const name = $("studentName").value.trim();
        const roll = $("rollNumber").value.trim();
        const subject = $("subject").value;

        if (!name || !roll || !questionBank[subject]) {
            alert("Please enter valid student details.");
            return;
        }

        student = { name, roll, subject };

        questions = [...questionBank[subject]];

        currentQuestion = 0;

        answers = Array(questions.length).fill(null);

        reviewed = Array(questions.length).fill(false);

        timeLeft = EXAM_TIME;

        examActive = true;
        examSubmitted = false;

        $("examTitle").textContent =
            subject + " Examination";

        $("studentInfo").textContent =
            `${name} | Roll No: ${roll}`;

        showPanel("exam");

        renderQuestion();
        renderPalette();
        updateProgress();

        startTimer();
    }
);

/* ==========================================
   7. EXAM TIMER
========================================== */

function startTimer() {

    clearInterval(timerInterval);

    deadline = Date.now() + EXAM_TIME * 1000;

    updateTimer();

    timerInterval = setInterval(() => {

        if (!examActive) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft = Math.max(
            0,
            Math.ceil((deadline - Date.now()) / 1000)
        );

        updateTimer();

        if (timeLeft <= 0) {
            submitExam(true);
        }

    }, 250);
}

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    $("timer").textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    $("timer").classList.toggle(
        "timer-warning",
        timeLeft <= 60
    );
}

/* ==========================================
   8. RENDER QUESTIONS
========================================== */

function renderQuestion() {

    if (!examActive) return;

    const question = questions[currentQuestion];

    $("questionCounter").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    $("questionText").textContent =
        question.question;

    const container = $("optionsContainer");

    container.replaceChildren();

    question.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "option";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "examOption";
        radio.value = index;

        radio.checked =
            answers[currentQuestion] === index;

        const text = document.createElement("span");

        text.textContent = option;

        label.append(radio, text);

        if (radio.checked) {
            label.classList.add("selected");
        }

        radio.addEventListener("change", () => {

            answers[currentQuestion] = index;

            reviewed[currentQuestion] = false;

            renderQuestion();
            renderPalette();
            updateProgress();
        });

        container.appendChild(label);

    });

    $("prevBtn").disabled =
        currentQuestion === 0;

    $("nextBtn").textContent =
        currentQuestion === questions.length - 1
            ? "Finish →"
            : "Next →";

    $("reviewBtn").textContent =
        reviewed[currentQuestion]
            ? "🚩 Remove Review"
            : "🚩 Mark for Review";
}

/* ==========================================
   9. NEXT / PREVIOUS
========================================== */

$("nextBtn").addEventListener("click", () => {

    if (!examActive) return;

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        renderQuestion();

    } else {

        confirmSubmission();

    }
});

$("prevBtn").addEventListener("click", () => {

    if (!examActive || currentQuestion === 0) return;

    currentQuestion--;

    renderQuestion();
});

/* ==========================================
   10. MARK FOR REVIEW
========================================== */

$("reviewBtn").addEventListener("click", () => {

    if (!examActive) return;

    reviewed[currentQuestion] =
        !reviewed[currentQuestion];

    renderQuestion();
    renderPalette();
});

/* ==========================================
   11. QUESTION PALETTE
========================================== */

function renderPalette() {

    const palette = $("questionPalette");

    palette.replaceChildren();

    questions.forEach((_, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.textContent = index + 1;

        button.className = "palette-btn";

        if (answers[index] !== null) {
            button.classList.add("answered");
        }

        if (reviewed[index]) {
            button.classList.add("review");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
        }

        button.setAttribute(
            "aria-label",
            `Go to question ${index + 1}`
        );

        button.addEventListener("click", () => {

            currentQuestion = index;

            renderQuestion();
            renderPalette();
        });

        palette.appendChild(button);
    });
}

/* ==========================================
   12. EXAM PROGRESS
========================================== */

function updateProgress() {

    const answered = answers.filter(
        answer => answer !== null
    ).length;

    const percentage = Math.round(
        (answered / questions.length) * 100
    );

    $("progressText").textContent =
        percentage + "% Answered";

    $("progressBar").style.width =
        percentage + "%";
}

/* ==========================================
   13. CONFIRM SUBMISSION
========================================== */

function confirmSubmission() {

    if (!examActive) return;

    const unanswered = answers.filter(
        answer => answer === null
    ).length;

    const message = unanswered > 0
        ? `You have ${unanswered} unanswered question(s). Submit anyway?`
        : "Are you sure you want to submit your examination?";

    if (confirm(message)) {
        submitExam(false);
    }
}

$("submitBtn").addEventListener(
    "click",
    confirmSubmission
);

/* ==========================================
   14. SUBMIT EXAM
========================================== */

function submitExam(autoSubmit = false) {

    if (!examActive || examSubmitted) return;

    examActive = false;
    examSubmitted = true;

    clearInterval(timerInterval);

    timeLeft = 0;

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((question, index) => {

        if (answers[index] === null) {

            skipped++;

        } else if (answers[index] === question.answer) {

            correct++;

        } else {

            wrong++;

        }
    });

    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    $("resultStudent").textContent =
        `${student.name} | ${student.subject} | Roll: ${student.roll}`;

    $("scorePercentage").textContent =
        percentage + "%";

    $("correctCount").textContent = correct;

    $("wrongCount").textContent = wrong;

    $("skippedCount").textContent = skipped;

    $("totalScore").textContent =
        `${correct}/${questions.length}`;

    $("resultStatus").textContent =
        percentage >= 60
            ? "🎉 Congratulations! You Passed!"
            : "📚 Keep Practicing! You Can Improve!";

    $("answerReview").classList.add("hidden");

    $("answerReview").replaceChildren();

    $("answerReviewBtn").textContent =
        "📋 Review Answers";

    showPanel("result");

    saveExamHistory({
        name: student.name,
        roll: student.roll,
        subject: student.subject,
        score: correct,
        total: questions.length,
        percentage,
        submittedAt: new Date().toISOString(),
        autoSubmitted: autoSubmit
    });

    if (autoSubmit) {
        alert("⏰ Time is up! Your examination was submitted automatically.");
    }
}

/* ==========================================
   15. REVIEW ANSWERS
========================================== */

$("answerReviewBtn").addEventListener("click", () => {

    const container = $("answerReview");

    if (!container.classList.contains("hidden")) {

        container.classList.add("hidden");

        $("answerReviewBtn").textContent =
            "📋 Review Answers";

        return;
    }

    container.replaceChildren();

    questions.forEach((question, index) => {

        const card = document.createElement("div");

        card.className = "review-card";

        const title = document.createElement("h3");

        title.textContent =
            `Q${index + 1}. ${question.question}`;

        const yourAnswer = document.createElement("p");

        yourAnswer.textContent =
            "Your Answer: " +
            (
                answers[index] === null
                    ? "Not Answered"
                    : question.options[answers[index]]
            );

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            "Correct Answer: " +
            question.options[question.answer];

        const status = document.createElement("strong");

        status.textContent =
            answers[index] === null
                ? "➖ Skipped"
                : answers[index] === question.answer
                    ? "✅ Correct"
                    : "❌ Incorrect";

        card.append(
            title,
            yourAnswer,
            correctAnswer,
            status
        );

        container.appendChild(card);
    });

    container.classList.remove("hidden");

    $("answerReviewBtn").textContent =
        "Hide Answer Review";
});

/* ==========================================
   16. RESTART EXAM
========================================== */

$("restartBtn").addEventListener("click", () => {

    clearInterval(timerInterval);

    examActive = false;
    examSubmitted = false;

    currentQuestion = 0;

    questions = [];
    answers = [];
    reviewed = [];

    timeLeft = EXAM_TIME;

    $("registrationForm").reset();

    showPanel("registration");
});

/* ==========================================
   17. SAVE EXAM HISTORY
========================================== */

function saveExamHistory(record) {

    try {

        let history = JSON.parse(
            localStorage.getItem("exampro_history") || "[]"
        );

        if (!Array.isArray(history)) {
            history = [];
        }

        history.unshift(record);

        history = history.slice(0, 50);

        localStorage.setItem(
            "exampro_history",
            JSON.stringify(history)
        );

    } catch (error) {

        console.warn(
            "Exam history could not be saved.",
            error
        );
    }
}

/* ==========================================
   18. INITIALIZE APP
========================================== */

function initializeApp() {

    loadTheme();

    showPanel("registration");

    showWelcomePopup();

    console.log("ExamPro initialized successfully.");
}

initializeApp();
