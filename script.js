"use strict";

/* =========================================
   EXAMPRO ADVANCED
   ONLINE EXAMINATION SYSTEM
   DEVELOPED BY ALOK KUMAR
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const EXAM_DURATION = 5 * 60;
    const EXAM_KEY = "exampro_active_exam";
    const THEME_KEY = "exampro_theme";

    let questions = [];
    let answers = {};
    let reviews = new Set();

    let currentQuestion = 0;
    let remainingTime = EXAM_DURATION;
    let timerInterval = null;
    let endTime = null;

    let student = null;
    let examSubmitted = false;

    // =====================================
    // QUESTION BANK
    // =====================================

    const questionBank = {

        HTML: [
            {
                q: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Text Machine Language",
                    "Hyper Tool Multi Language",
                    "Home Text Markup Language"
                ],
                answer: 0
            },
            {
                q: "Which tag creates a hyperlink?",
                options: [
                    "<link>",
                    "<a>",
                    "<href>",
                    "<url>"
                ],
                answer: 1
            },
            {
                q: "Which HTML tag displays an image?",
                options: [
                    "<picture>",
                    "<src>",
                    "<img>",
                    "<image>"
                ],
                answer: 2
            },
            {
                q: "Which HTML element is used for the largest heading?",
                options: [
                    "<h6>",
                    "<heading>",
                    "<head>",
                    "<h1>"
                ],
                answer: 3
            },
            {
                q: "Which attribute provides alternative text for images?",
                options: [
                    "title",
                    "alt",
                    "src",
                    "name"
                ],
                answer: 1
            }
        ],

        CSS: [
            {
                q: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                answer: 2
            },
            {
                q: "Which property changes text color?",
                options: [
                    "background",
                    "color",
                    "font-style",
                    "text-color"
                ],
                answer: 1
            },
            {
                q: "Which selector targets an element with id='box'?",
                options: [
                    ".box",
                    "#box",
                    "*box",
                    "box#"
                ],
                answer: 1
            },
            {
                q: "Which CSS property controls text size?",
                options: [
                    "font-size",
                    "text-size",
                    "size",
                    "font-weight"
                ],
                answer: 0
            },
            {
                q: "Which declaration enables Flexbox?",
                options: [
                    "position: flex",
                    "display: block",
                    "display: flex",
                    "float: flex"
                ],
                answer: 2
            }
        ],

        JavaScript: [
            {
                q: "Which keyword declares a block-scoped variable?",
                options: [
                    "var",
                    "let",
                    "define",
                    "int"
                ],
                answer: 1
            },
            {
                q: "Which operator checks strict equality?",
                options: [
                    "=",
                    "==",
                    "===",
                    "!="
                ],
                answer: 2
            },
            {
                q: "Which method converts JSON text into a JavaScript value?",
                options: [
                    "JSON.parse()",
                    "JSON.stringify()",
                    "JSON.convert()",
                    "JSON.read()"
                ],
                answer: 0
            },
            {
                q: "Which method selects an element by its ID?",
                options: [
                    "document.query()",
                    "document.getElementById()",
                    "document.findId()",
                    "document.selectId()"
                ],
                answer: 1
            },
            {
                q: "What is the result of typeof []?",
                options: [
                    "array",
                    "list",
                    "object",
                    "undefined"
                ],
                answer: 2
            }
        ],

        DSA: [
            {
                q: "Which data structure follows LIFO?",
                options: [
                    "Queue",
                    "Stack",
                    "Tree",
                    "Graph"
                ],
                answer: 1
            },
            {
                q: "Which data structure follows FIFO?",
                options: [
                    "Stack",
                    "Tree",
                    "Queue",
                    "Heap"
                ],
                answer: 2
            },
            {
                q: "What is the time complexity of binary search?",
                options: [
                    "O(n)",
                    "O(n²)",
                    "O(log n)",
                    "O(1)"
                ],
                answer: 2
            },
            {
                q: "Which data structure uses nodes and edges?",
                options: [
                    "Array",
                    "Graph",
                    "Stack",
                    "Queue"
                ],
                answer: 1
            },
            {
                q: "What is the time complexity of accessing an array element by index?",
                options: [
                    "O(n)",
                    "O(log n)",
                    "O(n²)",
                    "O(1)"
                ],
                answer: 3
            }
        ]
    };

    // =====================================
    // UTILITY FUNCTIONS
    // =====================================

    function escapeHTML(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    function showSection(sectionId) {

        ["registration", "exam", "result"]
            .forEach(id => {
                $(id).classList.add("hidden");
            });

        $(sectionId).classList.remove("hidden");
    }

    // =====================================
    // WELCOME POPUP
    // =====================================

    function showWelcomePopup() {

        if ($("alokWelcome")) return;

        const popup = document.createElement("div");

        popup.id = "alokWelcome";

        popup.innerHTML = `
            <div class="welcome-popup-card"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="welcomeHeading">

                <div class="welcome-emoji">🎓</div>

                <h1 id="welcomeHeading">
                    Welcome to Alok Website! 🎉
                </h1>

                <h2>ExamPro Advanced</h2>

                <p>
                    Your Smart Online Examination Platform
                </p>

                <p>
                    Learn • Practice • Test • Achieve
                </p>

                <p class="welcome-developer">
                    ✨ Designed & Developed by Alok Kumar ✨
                </p>

                <button id="welcomeStartBtn" type="button">
                    🚀 Let's Get Started
                </button>

            </div>
        `;

        document.body.appendChild(popup);

        $("welcomeStartBtn").focus();

        $("welcomeStartBtn").addEventListener("click", () => {
            popup.remove();
        });
    }

    showWelcomePopup();

    // =====================================
    // DARK MODE
    // =====================================

    function applyTheme(theme) {

        const dark = theme === "dark";

        document.body.classList.toggle(
            "dark-mode",
            dark
        );

        $("themeBtn").textContent = dark ? "☀️" : "🌙";

        localStorage.setItem(
            THEME_KEY,
            dark ? "dark" : "light"
        );
    }

    $("themeBtn").addEventListener("click", () => {

        const dark = document.body.classList
            .contains("dark-mode");

        applyTheme(dark ? "light" : "dark");
    });

    applyTheme(
        localStorage.getItem(THEME_KEY) || "light"
    );

    // =====================================
    // SAVE EXAM PROGRESS
    // =====================================

    function saveProgress() {

        if (!student || examSubmitted) return;

        const data = {
            student,
            questions,
            answers,
            reviews: [...reviews],
            currentQuestion,
            remainingTime,
            endTime
        };

        localStorage.setItem(
            EXAM_KEY,
            JSON.stringify(data)
        );
    }

    function clearProgress() {
        localStorage.removeItem(EXAM_KEY);
    }

    // =====================================
    // START EXAMINATION
    // =====================================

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

            questions = shuffleArray(
                questionBank[subject]
            );

            answers = {};
            reviews = new Set();

            currentQuestion = 0;
            remainingTime = EXAM_DURATION;

            examSubmitted = false;

            endTime = Date.now() +
                EXAM_DURATION * 1000;

            initializeExam();
        }
    );

    // =====================================
    // INITIALIZE EXAM
    // =====================================

    function initializeExam() {

        showSection("exam");

        $("examTitle").textContent =
            `${student.subject} Examination`;

        $("studentInfo").textContent =
            `${student.name} | Roll No: ${student.roll}`;

        renderQuestion();
        renderPalette();
        updateProgress();

        startTimer();
        saveProgress();
    }

    // =====================================
    // RENDER QUESTIONS
    // =====================================

    function renderQuestion() {

        const question = questions[currentQuestion];

        if (!question) return;

        $("questionCounter").textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        $("questionText").textContent = question.q;

        const container = $("optionsContainer");

        container.innerHTML = "";

        question.options.forEach((option, index) => {

            const label = document.createElement("label");

            label.className = "exam-option";

            if (answers[currentQuestion] === index) {
                label.classList.add("selected");
            }

            const input = document.createElement("input");

            input.type = "radio";
            input.name = "examAnswer";
            input.value = index;

            input.checked =
                answers[currentQuestion] === index;

            const span = document.createElement("span");

            span.textContent =
                `${String.fromCharCode(65 + index)}. ${option}`;

            label.append(input, span);

            input.addEventListener("change", () => {

                answers[currentQuestion] = index;

                renderQuestion();
                renderPalette();
                updateProgress();
                saveProgress();
            });

            container.appendChild(label);
        });

        $("prevBtn").disabled = currentQuestion === 0;

        $("nextBtn").textContent =
            currentQuestion === questions.length - 1
                ? "Finish Navigation ✓"
                : "Next →";

        $("reviewBtn").textContent =
            reviews.has(currentQuestion)
                ? "🚩 Remove Review"
                : "🚩 Mark for Review";
    }

    // =====================================
    // QUESTION NAVIGATION
    // =====================================

    function goToQuestion(index) {

        if (index < 0 || index >= questions.length) {
            return;
        }

        currentQuestion = index;

        renderQuestion();
        renderPalette();
        saveProgress();
    }

    $("prevBtn").addEventListener("click", () => {
        goToQuestion(currentQuestion - 1);
    });

    $("nextBtn").addEventListener("click", () => {

        if (currentQuestion < questions.length - 1) {
            goToQuestion(currentQuestion + 1);
        } else {
            confirmSubmission();
        }
    });

    // =====================================
    // MARK FOR REVIEW
    // =====================================

    $("reviewBtn").addEventListener("click", () => {

        if (reviews.has(currentQuestion)) {
            reviews.delete(currentQuestion);
        } else {
            reviews.add(currentQuestion);
        }

        renderQuestion();
        renderPalette();
        saveProgress();
    });

    // =====================================
    // QUESTION PALETTE
    // =====================================

    function renderPalette() {

        const palette = $("questionPalette");

        palette.innerHTML = "";

        questions.forEach((question, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "palette-btn";

            button.textContent = index + 1;

            if (Object.hasOwn(answers, index)) {
                button.classList.add("answered");
            }

            if (reviews.has(index)) {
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
                goToQuestion(index);
            });

            palette.appendChild(button);
        });
    }

    // =====================================
    // PROGRESS BAR
    // =====================================

    function updateProgress() {

        const answered = Object.keys(answers).length;

        const percentage = Math.round(
            answered / questions.length * 100
        );

        $("progressText").textContent =
            `${percentage}% Answered`;

        $("progressBar").style.width =
            `${percentage}%`;
    }

    // =====================================
    // EXAM TIMER
    // =====================================

    function startTimer() {

        clearInterval(timerInterval);

        updateTimer();

        timerInterval = setInterval(() => {
            updateTimer();
        }, 1000);
    }

    function updateTimer() {

        remainingTime = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        const minutes = Math.floor(remainingTime / 60);
        const seconds = remainingTime % 60;

        $("timer").textContent =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;

        if (remainingTime <= 60) {
            $("timer").classList.add("time-warning");
        } else {
            $("timer").classList.remove("time-warning");
        }

        if (remainingTime === 0 && !examSubmitted) {

            clearInterval(timerInterval);

            submitExam(true);
        }
    }

    // =====================================
    // CONFIRM SUBMISSION
    // =====================================

    $("submitBtn").addEventListener(
        "click",
        confirmSubmission
    );

    function confirmSubmission() {

        const answered = Object.keys(answers).length;

        const unanswered = questions.length - answered;

        const message =
            `Answered: ${answered}\n` +
            `Unanswered: ${unanswered}\n` +
            `Marked for Review: ${reviews.size}\n\n` +
            `Are you sure you want to submit?`;

        if (confirm(message)) {
            submitExam(false);
        }
    }

    // =====================================
    // SUBMIT EXAM
    // =====================================

    function submitExam(autoSubmitted = false) {

        if (examSubmitted) return;

        examSubmitted = true;

        clearInterval(timerInterval);

        let correct = 0;
        let wrong = 0;
        let skipped = 0;

        questions.forEach((question, index) => {

            if (!Object.hasOwn(answers, index)) {
                skipped++;
            } else if (answers[index] === question.answer) {
                correct++;
            } else {
                wrong++;
            }
        });

        const total = questions.length;

        const percentage = Math.round(
            correct / total * 100
        );

        showSection("result");

        $("resultStudent").textContent =
            `${student.name} | ${student.subject} | Roll: ${student.roll}`;

        $("scorePercentage").textContent =
            `${percentage}%`;

        $("correctCount").textContent = correct;
        $("wrongCount").textContent = wrong;
        $("skippedCount").textContent = skipped;

        $("totalScore").textContent =
            `${correct}/${total}`;

        let grade;
        let resultMessage;

        if (percentage >= 90) {
            grade = "A+";
            resultMessage = "🏆 Outstanding Performance!";
        } else if (percentage >= 75) {
            grade = "A";
            resultMessage = "🌟 Excellent Work!";
        } else if (percentage >= 60) {
            grade = "B";
            resultMessage = "🎉 Congratulations! You Passed!";
        } else if (percentage >= 40) {
            grade = "C";
            resultMessage = "✅ Passed! Keep Improving!";
        } else {
            grade = "F";
            resultMessage = "📚 Keep Practicing!";
        }

        $("resultStatus").textContent =
            `${resultMessage} | Grade ${grade}`;

        // Pass threshold: 40%
        const passed = percentage >= 40;

        const resultData = {
            ...student,
            date: new Date().toLocaleString("en-IN"),
            correct,
            wrong,
            skipped,
            total,
            percentage,
            grade,
            passed,
            autoSubmitted
        };

        // Save latest completed result
        localStorage.setItem(
            "exampro_last_result",
            JSON.stringify(resultData)
        );

        clearProgress();

        renderAnswerReview();

        $("answerReview").classList.add("hidden");

        $("answerReviewBtn").textContent =
            "📋 Review Answers";

        if (passed) {
            launchCelebration();
        }

        if (autoSubmitted) {
            setTimeout(() => {
                alert("⏰ Time is over! Exam automatically submitted.");
            }, 200);
        }
    }

    // =====================================
    // ANSWER REVIEW
    // =====================================

    function renderAnswerReview() {

        const container = $("answerReview");

        container.innerHTML = "";

        questions.forEach((question, index) => {

            const selected = answers[index];

            const isCorrect = selected === question.answer;

            const card = document.createElement("div");

            card.className = "review-card";

            const heading = document.createElement("h3");

            heading.textContent =
                `Q${index + 1}. ${question.q}`;

            const yourAnswer = document.createElement("p");

            yourAnswer.textContent =
                "Your Answer: " +
                (selected === undefined
                    ? "Not Answered"
                    : question.options[selected]);

            const correctAnswer = document.createElement("p");

            correctAnswer.textContent =
                "Correct Answer: " +
                question.options[question.answer];

            const status = document.createElement("strong");

            status.textContent =
                selected === undefined
                    ? "➖ Skipped"
                    : isCorrect
                        ? "✅ Correct"
                        : "❌ Incorrect";

            status.style.color =
                isCorrect ? "#16a34a" : "#dc2626";

            card.append(
                heading,
                yourAnswer,
                correctAnswer,
                status
            );

            container.appendChild(card);
        });
    }

    $("answerReviewBtn").addEventListener(
        "click",
        () => {

            const review = $("answerReview");

            review.classList.toggle("hidden");

            $("answerReviewBtn").textContent =
                review.classList.contains("hidden")
                    ? "📋 Review Answers"
                    : "✕ Hide Answers";
        }
    );

    // =====================================
    // RESTART EXAM
    // =====================================

    $("restartBtn").addEventListener("click", () => {

        if (!confirm("Start a new examination?")) {
            return;
        }

        clearInterval(timerInterval);
        clearProgress();

        questions = [];
        answers = {};
        reviews = new Set();

        currentQuestion = 0;
        remainingTime = EXAM_DURATION;

        student = null;
        examSubmitted = false;
        endTime = null;

        $("registrationForm").reset();

        showSection("registration");
    });

    // =====================================
    // CELEBRATION
    // =====================================

    function launchCelebration() {

        const emojis = ["🎉", "🎊", "⭐", "🏆", "✨"];

        for (let i = 0; i < 25; i++) {

            const element = document.createElement("span");

            element.textContent =
                emojis[Math.floor(Math.random() * emojis.length)];

            element.className = "celebration-emoji";

            element.style.left =
                `${Math.random() * 100}%`;

            element.style.animationDelay =
                `${Math.random() * 2}s`;

            document.body.appendChild(element);

            setTimeout(() => {
                element.remove();
            }, 4500);
        }
    }

    // =====================================
    // DOWNLOAD RESULT
    // =====================================

    function downloadResult() {

        const raw = localStorage.getItem(
            "exampro_last_result"
        );

        if (!raw) {
            alert("No result is available.");
            return;
        }

        const result = JSON.parse(raw);

        const report = [
            "EXAMPRO - EXAMINATION RESULT",
            "--------------------------------",
            `Student: ${result.name}`,
            `Roll Number: ${result.roll}`,
            `Subject: ${result.subject}`,
            `Date: ${result.date}`,
            "",
            `Total Questions: ${result.total}`,
            `Correct Answers: ${result.correct}`,
            `Wrong Answers: ${result.wrong}`,
            `Skipped Questions: ${result.skipped}`,
            `Score: ${result.correct}/${result.total}`,
            `Percentage: ${result.percentage}%`,
            `Grade: ${result.grade}`,
            `Result: ${result.passed ? "PASS" : "FAIL"}`,
            "",
            "Designed & Developed by Alok Kumar"
        ].join("\n");

        const blob = new Blob(
            [report],
            { type: "text/plain;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "ExamPro_Result.txt";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }

    const downloadBtn = document.createElement("button");

    downloadBtn.type = "button";
    downloadBtn.textContent = "📥 Download Result";
    downloadBtn.className = "btn primary";

    downloadBtn.addEventListener(
        "click",
        downloadResult
    );

    $("result").querySelector(".result-actions")
        .appendChild(downloadBtn);

    // =====================================
    // RESUME SAVED EXAM
    // =====================================

    function resumeExam() {

        const saved = localStorage.getItem(EXAM_KEY);

        if (!saved) return;

        try {

            const data = JSON.parse(saved);

            if (
                !data.student ||
                !Array.isArray(data.questions) ||
                data.questions.length === 0 ||
                !Number.isFinite(data.endTime)
            ) {
                clearProgress();
                return;
            }

            const canResume = confirm(
                "📚 An unfinished examination was found.\n\n" +
                "Would you like to resume it?"
            );

            if (!canResume) {
                clearProgress();
                return;
            }

            student = data.student;
            questions = data.questions;
            answers = data.answers || {};

            reviews = new Set(data.reviews || []);

            currentQuestion = Math.min(
                Math.max(0, data.currentQuestion || 0),
                questions.length - 1
            );

            endTime = data.endTime;
            examSubmitted = false;

            if (Date.now() >= endTime) {

                submitExam(true);
                return;
            }

            initializeExam();

        } catch (error) {

            console.error("Resume error:", error);
            clearProgress();
        }
    }

    resumeExam();

    console.log(
        "%c🎓 EXAMPRO ADVANCED",
        "font-size:24px;color:#6366f1;font-weight:bold"
    );

    console.log("Developed by Alok Kumar");

});
