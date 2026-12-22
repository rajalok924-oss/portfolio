// =======================================
// ExamPro - Online Examination System
// Developed by Alok Kumar
// =======================================

// Question Bank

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
            question: "Which tag creates a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: 1
        },
        {
            question: "Which HTML tag displays an image?",
            options: ["<picture>", "<src>", "<img>", "<image>"],
            answer: 2
        },
        {
            question: "Which tag is used for the largest heading?",
            options: ["<h6>", "<h1>", "<head>", "<heading>"],
            answer: 1
        },
        {
            question: "Which attribute provides alternative text for images?",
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
                "Computer Style System",
                "Colorful Style Sheets"
            ],
            answer: 1
        },
        {
            question: "Which CSS property changes text color?",
            options: ["font-color", "text-color", "color", "background"],
            answer: 2
        },
        {
            question: "Which property controls text size?",
            options: ["font-size", "text-size", "size", "font-style"],
            answer: 0
        },
        {
            question: "Which CSS property creates rounded corners?",
            options: ["border-style", "radius", "border-radius", "corner"],
            answer: 2
        },
        {
            question: "Which display value enables Flexbox?",
            options: ["block", "flex", "grid", "inline"],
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
            question: "Which method selects an element by ID?",
            options: [
                "getElementById()",
                "queryId()",
                "selectId()",
                "findElement()"
            ],
            answer: 0
        },
        {
            question: "Which operator checks strict equality?",
            options: ["=", "==", "===", "!="],
            answer: 2
        },
        {
            question: "Which method converts JSON text into an object?",
            options: [
                "JSON.stringify()",
                "JSON.parse()",
                "JSON.convert()",
                "JSON.object()"
            ],
            answer: 1
        },
        {
            question: "Which array method adds an element to the end?",
            options: ["pop()", "shift()", "push()", "slice()"],
            answer: 2
        }
    ],

    DSA: [
        {
            question: "Which data structure follows LIFO?",
            options: ["Queue", "Stack", "Array", "Graph"],
            answer: 1
        },
        {
            question: "Which data structure follows FIFO?",
            options: ["Stack", "Tree", "Queue", "Heap"],
            answer: 2
        },
        {
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            answer: 2
        },
        {
            question: "Which traversal uses a queue?",
            options: ["DFS", "BFS", "Inorder", "Postorder"],
            answer: 1
        },
        {
            question: "What is the worst-case time complexity of linear search?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            answer: 2
        }
    ]
};

// Application State

let questions = [];
let answers = [];
let markedForReview = [];

let currentQuestion = 0;
let remainingSeconds = 300;
let timerInterval = null;
let examEndTime = 0;

let student = {
    name: "",
    roll: "",
    subject: ""
};

let examFinished = false;

// DOM Helpers

const $ = id => document.getElementById(id);

function showSection(sectionId) {
    ["registration", "exam", "result"].forEach(id => {
        $(id).classList.toggle("hidden", id !== sectionId);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Start Examination

$("registrationForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("studentName").value.trim();
    const roll = $("rollNumber").value.trim();
    const subject = $("subject").value;

    if (!name || !roll || !questionBank[subject]) {
        alert("Please enter valid student details.");
        return;
    }

    student = { name, roll, subject };

    // Clone questions so original question bank remains unchanged.
    questions = questionBank[subject].map(q => ({
        ...q,
        options: [...q.options]
    }));

    answers = Array(questions.length).fill(null);
    markedForReview = Array(questions.length).fill(false);

    currentQuestion = 0;
    remainingSeconds = 300;
    examFinished = false;

    $("examTitle").textContent = subject + " Examination";

    $("studentInfo").textContent =
        `${student.name} | Roll No: ${student.roll}`;

    showSection("exam");

    renderQuestion();
    startTimer();
});

// Timer

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderTimer() {
    $("timer").textContent = formatTime(remainingSeconds);

    $("timer").classList.toggle(
        "low-time",
        remainingSeconds <= 60
    );
}

function startTimer() {
    clearInterval(timerInterval);

    examEndTime = Date.now() + remainingSeconds * 1000;

    renderTimer();

    timerInterval = setInterval(() => {
        if (examFinished) {
            clearInterval(timerInterval);
            return;
        }

        remainingSeconds = Math.max(
            0,
            Math.ceil((examEndTime - Date.now()) / 1000)
        );

        renderTimer();

        if (remainingSeconds === 0) {
            submitExam(true);
        }
    }, 250);
}

// Render Question

function renderQuestion() {
    const question = questions[currentQuestion];

    $("questionCounter").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    $("questionText").textContent = question.question;

    const container = $("optionsContainer");
    container.replaceChildren();

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        if (answers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            if (examFinished) return;

            answers[currentQuestion] = index;

            renderQuestion();
        });

        container.appendChild(button);
    });

    $("prevBtn").disabled = currentQuestion === 0;

    $("nextBtn").textContent =
        currentQuestion === questions.length - 1
            ? "First Question ↻"
            : "Next →";

    $("reviewBtn").textContent =
        markedForReview[currentQuestion]
            ? "🚩 Remove Review"
            : "🚩 Mark for Review";

    updateProgress();
    renderPalette();
}

// Progress Bar

function updateProgress() {
    const answered = answers.filter(a => a !== null).length;

    const percentage = Math.round(
        (answered / questions.length) * 100
    );

    $("progressBar").style.width = percentage + "%";

    $("progressText").textContent =
        `${percentage}% Answered`;
}

// Previous Question

$("prevBtn").addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
});

// Next Question

$("nextBtn").addEventListener("click", () => {
    currentQuestion =
        (currentQuestion + 1) % questions.length;

    renderQuestion();
});

// Mark for Review

$("reviewBtn").addEventListener("click", () => {
    markedForReview[currentQuestion] =
        !markedForReview[currentQuestion];

    renderQuestion();
});

// Question Palette

function renderPalette() {
    const palette = $("questionPalette");

    palette.replaceChildren();

    questions.forEach((question, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "palette-btn";
        button.textContent = index + 1;

        if (answers[index] !== null) {
            button.classList.add("answered");
        }

        if (markedForReview[index]) {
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
        });

        palette.appendChild(button);
    });
}

// Submit Examination

$("submitBtn").addEventListener("click", () => {
    if (examFinished) return;

    const unanswered = answers.filter(a => a === null).length;

    const message = unanswered > 0
        ? `You have ${unanswered} unanswered question(s). Submit anyway?`
        : "Are you sure you want to submit your examination?";

    if (confirm(message)) {
        submitExam(false);
    }
});

function submitExam(autoSubmitted) {
    if (examFinished) return;

    examFinished = true;
    clearInterval(timerInterval);

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((question, index) => {
        const answer = answers[index];

        if (answer === null) {
            skipped++;
        } else if (answer === question.answer) {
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

    $("scorePercentage").textContent = percentage + "%";
    $("correctCount").textContent = correct;
    $("wrongCount").textContent = wrong;
    $("skippedCount").textContent = skipped;

    $("totalScore").textContent =
        `${correct}/${questions.length}`;

    $("resultStatus").textContent = autoSubmitted
        ? "⏱️ Time Up! Examination Auto-Submitted"
        : percentage >= 40
            ? "🎉 Congratulations! You Passed"
            : "📚 Keep Practicing!";

    const result = {
        student: { ...student },
        correct,
        wrong,
        skipped,
        percentage,
        submittedAt: new Date().toISOString()
    };

    try {
        const history = JSON.parse(
            localStorage.getItem("exampro-results") || "[]"
        );

        const safeHistory = Array.isArray(history)
            ? history
            : [];

        safeHistory.push(result);

        localStorage.setItem(
            "exampro-results",
            JSON.stringify(safeHistory.slice(-20))
        );
    } catch {
        console.warn("Result could not be saved locally.");
    }

    $("answerReview").classList.add("hidden");

    renderAnswerReview();
    showSection("result");
}

// Answer Review

function renderAnswerReview() {
    const container = $("answerReview");

    container.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = "📋 Answer Review";

    container.appendChild(heading);

    questions.forEach((question, index) => {
        const card = document.createElement("div");
        card.className = "review-item";

        const title = document.createElement("h3");
        title.textContent =
            `${index + 1}. ${question.question}`;

        const yourAnswer = document.createElement("p");

        const selected = answers[index];

        const userText = selected === null
            ? "Not Answered"
            : question.options[selected];

        yourAnswer.textContent = `Your Answer: ${userText}`;

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            `Correct Answer: ${question.options[question.answer]}`;

        yourAnswer.className =
            selected === question.answer
                ? "correct"
                : "incorrect";

        correctAnswer.className = "correct";

        card.append(title, yourAnswer, correctAnswer);

        container.appendChild(card);
    });
}

$("answerReviewBtn").addEventListener("click", () => {
    $("answerReview").classList.toggle("hidden");
});

// Restart Examination

$("restartBtn").addEventListener("click", () => {
    clearInterval(timerInterval);

    $("registrationForm").reset();

    questions = [];
    answers = [];
    markedForReview = [];

    currentQuestion = 0;
    examFinished = false;

    showSection("registration");
});

// Dark Mode

const themeBtn = $("themeBtn");

function updateTheme() {
    const dark = document.body.classList.contains("dark");

    themeBtn.textContent = dark ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        dark ? "Enable light mode" : "Enable dark mode"
    );
}

try {
    if (localStorage.getItem("exampro-theme") === "dark") {
        document.body.classList.add("dark");
    }
} catch {
    // Continue with default theme.
}

updateTheme();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    try {
        localStorage.setItem(
            "exampro-theme",
            document.body.classList.contains("dark")
                ? "dark"
                : "light"
        );
    } catch {
        // Theme still works for this session.
    }

    updateTheme();
});