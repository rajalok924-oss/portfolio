"use strict";

/* ==========================================
   EXAMPRO ADVANCED v3.0
   DEVELOPER: ALOK KUMAR
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    // ======================================
    // EXAM SETTINGS
    // ======================================

    const EXAM_TIME = 300;
    const PASS_PERCENTAGE = 40;

    let questions = [];
    let answers = {};
    let markedReview = new Set();

    let currentQuestion = 0;
    let student = null;

    let timerInterval = null;
    let endTime = 0;
    let submitted = false;

    // ======================================
    // QUESTION BANK
    // ======================================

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
                q: "Which HTML tag creates a hyperlink?",
                options: [
                    "<link>",
                    "<a>",
                    "<url>",
                    "<href>"
                ],
                answer: 1
            },
            {
                q: "Which tag displays an image?",
                options: [
                    "<picture>",
                    "<image>",
                    "<img>",
                    "<src>"
                ],
                answer: 2
            },
            {
                q: "Which tag is the largest heading?",
                options: [
                    "<h6>",
                    "<h3>",
                    "<head>",
                    "<h1>"
                ],
                answer: 3
            },
            {
                q: "Which attribute provides alternative image text?",
                options: [
                    "title",
                    "alt",
                    "name",
                    "src"
                ],
                answer: 1
            }
        ],

        CSS: [
            {
                q: "What does CSS stand for?",
                options: [
                    "Computer Style System",
                    "Creative Style Sheets",
                    "Cascading Style Sheets",
                    "Color Style System"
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
                    "box",
                    "*box"
                ],
                answer: 1
            },
            {
                q: "Which property controls text size?",
                options: [
                    "font-size",
                    "text-size",
                    "font-weight",
                    "size"
                ],
                answer: 0
            },
            {
                q: "How do you enable Flexbox?",
                options: [
                    "display: block",
                    "position: flex",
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
                    "int",
                    "define"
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
                q: "Which method parses JSON text?",
                options: [
                    "JSON.parse()",
                    "JSON.stringify()",
                    "JSON.convert()",
                    "JSON.read()"
                ],
                answer: 0
            },
            {
                q: "Which method selects an element by ID?",
                options: [
                    "document.find()",
                    "document.getElementById()",
                    "document.select()",
                    "document.getId()"
                ],
                answer: 1
            },
            {
                q: "What is typeof [] in JavaScript?",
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
                q: "What is binary search time complexity?",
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
                q: "What is array index access complexity?",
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

    // ======================================
    // UTILITIES
    // ======================================

    function showSection(id) {

        ["registration", "exam", "result"]
            .forEach(section => {
                $(section).classList.add("hidden");
            });

        $(id).classList.remove("hidden");

        if (id === "exam") {
            $("features").classList.add("hidden");
            $("instructions").classList.add("hidden");
        } else if (id === "result") {
            $("features").classList.add("hidden");
            $("instructions").classList.add("hidden");
        } else {
            $("features").classList.remove("hidden");
            $("instructions").classList.remove("hidden");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function shuffle(array) {

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [result[i], result[j]] =
                [result[j], result[i]];
        }

        return result;
    }

    function hasAnswer(index) {
        return Object.prototype.hasOwnProperty.call(
            answers,
            index
        );
    }

    // ======================================
    // PREMIUM WELCOME POPUP
    // ======================================

    function initializeWelcome() {

        const popup = $("welcomePopup");

        if (!popup) return;

        const content = popup.querySelector(
            ".welcome-popup-content"
        );

        // Add animated Alok profile
        const profile = document.createElement("div");

        profile.className = "alok-profile";

        profile.innerHTML = `
            <div class="alok-profile-avatar">
                AK
            </div>

            <div class="alok-profile-name">
                Alok Kumar
            </div>

            <p class="alok-profile-role">
                👨‍💻 Project Developer
            </p>
        `;

        const icon = content.querySelector(".popup-icon");

        if (icon) {
            icon.replaceWith(profile);
        } else {
            content.prepend(profile);
        }

        document.body.style.overflow = "hidden";

        const startButton = $("welcomeStartBtn");

        startButton.focus();

        startButton.addEventListener("click", () => {

            popup.style.transition =
                "opacity .4s ease, visibility .4s ease";

            popup.style.opacity = "0";
            popup.style.visibility = "hidden";

            document.body.style.overflow = "";

            setTimeout(() => {
                popup.remove();
                $("studentName").focus();
            }, 400);
        });
    }

    initializeWelcome();

    // ======================================
    // DARK MODE
    // ======================================

    function applyTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle(
            "dark-mode",
            isDark
        );

        $("themeBtn").textContent =
            isDark ? "☀️" : "🌙";

        localStorage.setItem(
            "exampro_theme",
            theme
        );
    }

    $("themeBtn").addEventListener("click", () => {

        const isDark = document.body.classList
            .contains("dark-mode");

        applyTheme(isDark ? "light" : "dark");
    });

    applyTheme(
        localStorage.getItem("exampro_theme") || "light"
    );

    // ======================================
    // STUDENT REGISTRATION
    // ======================================

    $("registrationForm").addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const name = $("studentName").value.trim();
            const roll = $("rollNumber").value.trim();
            const subject = $("subject").value;

            if (!name || !roll || !questionBank[subject]) {
                alert("⚠️ Please fill valid student details!");
                return;
            }

            if (!$("agreeInstructions").checked) {
                alert("Please accept exam instructions!");
                return;
            }

            student = {
                name,
                roll,
                subject
            };

            questions = shuffle(questionBank[subject]);

            answers = {};
            markedReview = new Set();

            currentQuestion = 0;
            submitted = false;

            endTime = Date.now() + EXAM_TIME * 1000;

            initializeExam();
        }
    );

    // ======================================
    // INITIALIZE EXAM
    // ======================================

    function initializeExam() {

        showSection("exam");

        $("examTitle").textContent =
            `${student.subject} Examination`;

        $("studentInfo").textContent =
            `${student.name} | Roll No: ${student.roll}`;

        renderQuestion();
        renderPalette();
        updateProgress();

        clearInterval(timerInterval);

        updateTimer();

        timerInterval = setInterval(updateTimer, 1000);
    }

    // ======================================
    // RENDER QUESTION
    // ======================================

    function renderQuestion() {

        if (submitted) return;

        const question = questions[currentQuestion];

        $("questionCounter").textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        $("questionText").textContent = question.q;

        const optionsContainer = $("optionsContainer");

        optionsContainer.innerHTML = "";

        question.options.forEach((option, index) => {

            const label = document.createElement("label");

            label.className = "exam-option";

            if (answers[currentQuestion] === index) {
                label.classList.add("selected");
            }

            const input = document.createElement("input");

            input.type = "radio";
            input.name = "examOption";
            input.value = index;

            input.checked =
                answers[currentQuestion] === index;

            const text = document.createElement("span");

            text.textContent =
                `${String.fromCharCode(65 + index)}. ${option}`;

            label.append(input, text);

            input.addEventListener("change", () => {

                answers[currentQuestion] = index;

                renderQuestion();
                renderPalette();
                updateProgress();
            });

            optionsContainer.appendChild(label);
        });

        $("prevBtn").disabled =
            currentQuestion === 0;

        $("nextBtn").textContent =
            currentQuestion === questions.length - 1
                ? "Finish Navigation ✓"
                : "Next Question →";

        $("reviewBtn").textContent =
            markedReview.has(currentQuestion)
                ? "🚩 Remove Review"
                : "🚩 Mark for Review";
    }

    // ======================================
    // QUESTION NAVIGATION
    // ======================================

    function navigateTo(index) {

        if (
            submitted ||
            index < 0 ||
            index >= questions.length
        ) {
            return;
        }

        currentQuestion = index;

        renderQuestion();
        renderPalette();
    }

    $("prevBtn").addEventListener("click", () => {
        navigateTo(currentQuestion - 1);
    });

    $("nextBtn").addEventListener("click", () => {

        if (currentQuestion < questions.length - 1) {
            navigateTo(currentQuestion + 1);
        } else {
            confirmSubmit();
        }
    });

    // ======================================
    // MARK FOR REVIEW
    // ======================================

    $("reviewBtn").addEventListener("click", () => {

        if (markedReview.has(currentQuestion)) {
            markedReview.delete(currentQuestion);
        } else {
            markedReview.add(currentQuestion);
        }

        renderQuestion();
        renderPalette();
    });

    // ======================================
    // QUESTION PALETTE
    // ======================================

    function renderPalette() {

        const palette = $("questionPalette");

        palette.innerHTML = "";

        questions.forEach((question, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "palette-btn";
            button.textContent = index + 1;

            if (hasAnswer(index)) {
                button.classList.add("answered");
            }

            if (markedReview.has(index)) {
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
                navigateTo(index);
            });

            palette.appendChild(button);
        });
    }

    // ======================================
    // PROGRESS
    // ======================================

    function updateProgress() {

        const answered = Object.keys(answers).length;

        const percentage = Math.round(
            answered / questions.length * 100
        );

        $("progressText").textContent =
            `${percentage}% Answered`;

        $("progressBar").style.width =
            `${percentage}%`;

        $("progressBar").parentElement.setAttribute(
            "aria-valuenow",
            String(percentage)
        );

        $("progressBar").parentElement.setAttribute(
            "aria-valuemin",
            "0"
        );

        $("progressBar").parentElement.setAttribute(
            "aria-valuemax",
            "100"
        );
    }

    // ======================================
    // TIMER
    // ======================================

    function updateTimer() {

        if (submitted) return;

        const remaining = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        const minutes = Math.floor(remaining / 60);
        const seconds = remaining % 60;

        $("timer").textContent =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;

        $("timer").classList.toggle(
            "time-warning",
            remaining <= 60
        );

        if (remaining === 0) {
            submitExam(true);
        }
    }

    // ======================================
    // EXAM SUBMISSION
    // ======================================

    $("submitBtn").addEventListener(
        "click",
        confirmSubmit
    );

    function confirmSubmit() {

        if (submitted) return;

        const answered = Object.keys(answers).length;
        const skipped = questions.length - answered;

        const message =
            `Answered: ${answered}\n` +
            `Not Answered: ${skipped}\n` +
            `Marked for Review: ${markedReview.size}\n\n` +
            `Are you sure you want to submit?`;

        if (confirm(message)) {
            submitExam(false);
        }
    }

    function submitExam(autoSubmitted = false) {

        if (submitted) return;

        submitted = true;

        clearInterval(timerInterval);

        let correct = 0;
        let wrong = 0;
        let skipped = 0;

        questions.forEach((question, index) => {

            if (!hasAnswer(index)) {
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

        const passed = percentage >= PASS_PERCENTAGE;

        $("resultStudent").textContent =
            `${student.name} | Roll: ${student.roll} | ${student.subject}`;

        $("scorePercentage").textContent =
            `${percentage}%`;

        $("correctCount").textContent = correct;
        $("wrongCount").textContent = wrong;
        $("skippedCount").textContent = skipped;

        $("totalScore").textContent =
            `${correct}/${total}`;

        let grade;

        if (percentage >= 90) {
            grade = "A+";
        } else if (percentage >= 75) {
            grade = "A";
        } else if (percentage >= 60) {
            grade = "B";
        } else if (percentage >= 40) {
            grade = "C";
        } else {
            grade = "F";
        }

        $("resultStatus").textContent = passed
            ? `🏆 Congratulations! You Passed | Grade ${grade}`
            : `📚 Keep Practicing | Grade ${grade}`;

        $("resultStatus").style.color =
            passed ? "#16a34a" : "#dc2626";

        const result = {
            ...student,
            date: new Date().toLocaleString("en-IN"),
            correct,
            wrong,
            skipped,
            total,
            percentage,
            grade,
            passed
        };

        localStorage.setItem(
            "exampro_last_result",
            JSON.stringify(result)
        );

        renderAnswerReview();

        $("answerReview").classList.add("hidden");

        $("answerReviewBtn").textContent =
            "📋 Review Answers";

        showSection("result");

        if (passed) {
            launchConfetti();
        }

        if (autoSubmitted) {

            setTimeout(() => {
                alert("⏰ Time Over! Exam automatically submitted.");
            }, 100);
        }
    }

    // ======================================
    // ANSWER REVIEW
    // ======================================

    function renderAnswerReview() {

        const container = $("answerReview");

        container.innerHTML = "";

        questions.forEach((question, index) => {

            const card = document.createElement("div");

            card.className = "review-card";

            const title = document.createElement("h3");

            title.textContent =
                `Q${index + 1}. ${question.q}`;

            const yourAnswer = document.createElement("p");

            yourAnswer.textContent =
                "Your Answer: " +
                (hasAnswer(index)
                    ? question.options[answers[index]]
                    : "Not Answered");

            const correctAnswer = document.createElement("p");

            correctAnswer.textContent =
                "Correct Answer: " +
                question.options[question.answer];

            const status = document.createElement("strong");

            const correct =
                answers[index] === question.answer;

            status.textContent = !hasAnswer(index)
                ? "➖ Skipped"
                : correct
                    ? "✅ Correct"
                    : "❌ Incorrect";

            status.style.color =
                correct ? "#16a34a" : "#dc2626";

            card.append(
                title,
                yourAnswer,
                correctAnswer,
                status
            );

            container.appendChild(card);
        });
    }

    $("answerReviewBtn").addEventListener("click", () => {

        const review = $("answerReview");

        review.classList.toggle("hidden");

        $("answerReviewBtn").textContent =
            review.classList.contains("hidden")
                ? "📋 Review Answers"
                : "✕ Hide Answers";
    });

    // ======================================
    // NEW EXAM
    // ======================================

    $("restartBtn").addEventListener("click", () => {

        clearInterval(timerInterval);

        questions = [];
        answers = {};
        markedReview = new Set();

        student = null;
        currentQuestion = 0;
        submitted = false;
        endTime = 0;

        $("registrationForm").reset();

        showSection("registration");

        $("studentName").focus();
    });

    // ======================================
    // RESULT DOWNLOAD
    // ======================================

    function downloadResult() {

        const raw = localStorage.getItem(
            "exampro_last_result"
        );

        if (!raw) {
            alert("No result found!");
            return;
        }

        const result = JSON.parse(raw);

        const report = [
            "EXAMPRO ADVANCED - RESULT",
            "=========================",
            `Student Name: ${result.name}`,
            `Roll Number: ${result.roll}`,
            `Subject: ${result.subject}`,
            `Date: ${result.date}`,
            "",
            `Total Questions: ${result.total}`,
            `Correct: ${result.correct}`,
            `Wrong: ${result.wrong}`,
            `Skipped: ${result.skipped}`,
            `Marks: ${result.correct}/${result.total}`,
            `Percentage: ${result.percentage}%`,
            `Grade: ${result.grade}`,
            `Status: ${result.passed ? "PASS" : "FAIL"}`,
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

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    const downloadBtn = document.createElement("button");

    downloadBtn.type = "button";
    downloadBtn.className = "btn primary";
    downloadBtn.textContent = "📥 Download Result";

    downloadBtn.addEventListener(
        "click",
        downloadResult
    );

    $("result")
        .querySelector(".result-actions")
        .appendChild(downloadBtn);

    // ======================================
    // CONFETTI ANIMATION
    // ======================================

    function launchConfetti() {

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        const emojis = ["🎉", "🎊", "⭐", "✨", "🏆"];

        for (let i = 0; i < 30; i++) {

            const piece = document.createElement("span");

            piece.className = "confetti-piece";

            piece.textContent = emojis[
                Math.floor(Math.random() * emojis.length)
            ];

            piece.style.left =
                `${Math.random() * 100}%`;

            piece.style.animationDelay =
                `${Math.random() * 1.5}s`;

            document.body.appendChild(piece);

            setTimeout(() => {
                piece.remove();
            }, 6000);
        }
    }

    console.log(
        "%c🎓 EXAMPRO ADVANCED v3.0",
        "color:#6366f1;font-size:24px;font-weight:bold"
    );

    console.log("Developed by Alok Kumar");

});
