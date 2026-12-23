/* ==========================================
   EXAMPRO ADVANCED
   ONLINE EXAMINATION SYSTEM
   Developer: Alok Kumar
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       DOM ELEMENTS
    ====================================== */

    const $ = (id) => document.getElementById(id);

    const welcomePopup = $("welcomePopup");
    const welcomeStartBtn = $("welcomeStartBtn");
    const closeWelcomeBtn = $("closeWelcomeBtn");

    const themeBtn = $("themeBtn");

    const registrationForm = $("registrationForm");
    const registrationSection = $("registration");
    const featuresSection = $("features");
    const instructionsSection = $("instructions");

    const examSection = $("exam");
    const resultSection = $("result");

    const examTitle = $("examTitle");
    const studentInfo = $("studentInfo");

    const timerElement = $("timer");

    const questionCounter = $("questionCounter");
    const progressText = $("progressText");
    const progressBar = $("progressBar");

    const questionText = $("questionText");
    const optionsContainer = $("optionsContainer");

    const prevBtn = $("prevBtn");
    const nextBtn = $("nextBtn");
    const reviewBtn = $("reviewBtn");

    const questionPalette = $("questionPalette");
    const submitBtn = $("submitBtn");

    const resultStudent = $("resultStudent");
    const scorePercentage = $("scorePercentage");
    const resultStatus = $("resultStatus");

    const correctCount = $("correctCount");
    const wrongCount = $("wrongCount");
    const skippedCount = $("skippedCount");
    const totalScore = $("totalScore");

    const answerReviewBtn = $("answerReviewBtn");
    const answerReview = $("answerReview");
    const restartBtn = $("restartBtn");

    /* ======================================
       QUESTION BANK
    ====================================== */

    const questionBank = {

        HTML: [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Text Machine Language",
                    "Hyper Tool Multi Language",
                    "Home Text Markup Language"
                ],
                answer: 0
            },
            {
                question: "Which HTML tag is used for the largest heading?",
                options: [
                    "<h6>",
                    "<heading>",
                    "<h1>",
                    "<head>"
                ],
                answer: 2
            },
            {
                question: "Which HTML tag creates a hyperlink?",
                options: [
                    "<link>",
                    "<a>",
                    "<href>",
                    "<url>"
                ],
                answer: 1
            },
            {
                question: "Which tag is used to display an image?",
                options: [
                    "<image>",
                    "<picture>",
                    "<src>",
                    "<img>"
                ],
                answer: 3
            },
            {
                question: "Which HTML tag creates an unordered list?",
                options: [
                    "<ol>",
                    "<ul>",
                    "<li>",
                    "<list>"
                ],
                answer: 1
            }
        ],

        CSS: [
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                answer: 2
            },
            {
                question: "Which property changes text color?",
                options: [
                    "font-color",
                    "text-color",
                    "color",
                    "background-color"
                ],
                answer: 2
            },
            {
                question: "Which property controls font size?",
                options: [
                    "font-size",
                    "text-size",
                    "font-style",
                    "size"
                ],
                answer: 0
            },
            {
                question: "Which CSS property makes a flex container?",
                options: [
                    "position: flex",
                    "display: flex",
                    "flex: true",
                    "layout: flex"
                ],
                answer: 1
            },
            {
                question: "Which CSS property rounds corners?",
                options: [
                    "border-style",
                    "corner-radius",
                    "border-radius",
                    "border-width"
                ],
                answer: 2
            }
        ],

        JavaScript: [
            {
                question: "Which keyword declares a block-scoped variable?",
                options: [
                    "var",
                    "let",
                    "define",
                    "int"
                ],
                answer: 1
            },
            {
                question: "Which operator checks strict equality?",
                options: [
                    "==",
                    "=",
                    "===",
                    "!="
                ],
                answer: 2
            },
            {
                question: "Which method writes a message to the browser console?",
                options: [
                    "console.log()",
                    "print()",
                    "echo()",
                    "document.print()"
                ],
                answer: 0
            },
            {
                question: "Which method converts a JSON string into an object?",
                options: [
                    "JSON.stringify()",
                    "JSON.parse()",
                    "JSON.convert()",
                    "JSON.object()"
                ],
                answer: 1
            },
            {
                question: "Which method adds an element to the end of an array?",
                options: [
                    "pop()",
                    "shift()",
                    "push()",
                    "slice()"
                ],
                answer: 2
            }
        ],

        DSA: [
            {
                question: "Which data structure follows LIFO?",
                options: [
                    "Queue",
                    "Stack",
                    "Array",
                    "Linked List"
                ],
                answer: 1
            },
            {
                question: "What is the time complexity of binary search?",
                options: [
                    "O(n)",
                    "O(n²)",
                    "O(log n)",
                    "O(1)"
                ],
                answer: 2
            },
            {
                question: "Which data structure follows FIFO?",
                options: [
                    "Stack",
                    "Tree",
                    "Queue",
                    "Graph"
                ],
                answer: 2
            },
            {
                question: "Which sorting algorithm typically has O(n log n) average time complexity?",
                options: [
                    "Bubble Sort",
                    "Merge Sort",
                    "Selection Sort",
                    "Insertion Sort"
                ],
                answer: 1
            },
            {
                question: "Which data structure is used in BFS traversal?",
                options: [
                    "Stack",
                    "Queue",
                    "Heap",
                    "Hash Table"
                ],
                answer: 1
            }
        ]

    };

    /* ======================================
       EXAM STATE
    ====================================== */

    let questions = [];

    let currentQuestion = 0;

    let selectedAnswers = [];

    let reviewQuestions = [];

    let studentName = "";
    let rollNumber = "";
    let selectedSubject = "";

    let remainingTime = 300;

    let timerInterval = null;

    let examActive = false;

    const EXAM_DURATION = 300;

    /* ======================================
       WELCOME POPUP
    ====================================== */

    function closeWelcomePopup() {

        if (welcomePopup) {
            welcomePopup.style.display = "none";
        }

    }

    welcomeStartBtn.addEventListener(
        "click",
        closeWelcomePopup
    );

    if (closeWelcomeBtn) {

        closeWelcomeBtn.addEventListener(
            "click",
            closeWelcomePopup
        );

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeWelcomePopup();
        }

    });

    /* ======================================
       DARK / LIGHT MODE
    ====================================== */

    function updateThemeButton() {

        const isDark = document.body.classList.contains(
            "dark-mode"
        );

        themeBtn.textContent = isDark ? "☀️" : "🌙";

        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

    }

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        updateThemeButton();

    });

    updateThemeButton();

    /* ======================================
       STUDENT REGISTRATION
    ====================================== */

    registrationForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const name = $("studentName").value.trim();
            const roll = $("rollNumber").value.trim();
            const subject = $("subject").value;

            const agreed = $("agreeInstructions").checked;

            if (!name || !roll || !subject) {

                alert("Please fill all required fields.");

                return;
            }

            if (!agreed) {

                alert("Please accept the examination instructions.");

                return;
            }

            if (!questionBank[subject]) {

                alert("Invalid examination subject.");

                return;
            }

            studentName = name;
            rollNumber = roll;
            selectedSubject = subject;

            startExamination();

        }
    );

    /* ======================================
       START EXAMINATION
    ====================================== */

    function startExamination() {

        clearInterval(timerInterval);

        questions = questionBank[selectedSubject];

        currentQuestion = 0;

        selectedAnswers = Array(questions.length).fill(null);

        reviewQuestions = Array(questions.length).fill(false);

        remainingTime = EXAM_DURATION;

        examActive = true;

        registrationSection.classList.add("hidden");
        featuresSection.classList.add("hidden");
        instructionsSection.classList.add("hidden");

        resultSection.classList.add("hidden");
        examSection.classList.remove("hidden");

        examTitle.textContent =
            selectedSubject + " Examination";

        studentInfo.textContent =
            "Student: " + studentName +
            " | Roll No: " + rollNumber;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        renderQuestion();

        updateTimerDisplay();

        startTimer();

    }

    /* ======================================
       EXAM TIMER
    ====================================== */

    function startTimer() {

        clearInterval(timerInterval);

        let deadline = Date.now() + remainingTime * 1000;

        timerInterval = setInterval(function () {

            if (!examActive) {

                clearInterval(timerInterval);
                return;

            }

            remainingTime = Math.max(
                0,
                Math.ceil((deadline - Date.now()) / 1000)
            );

            updateTimerDisplay();

            if (remainingTime <= 0) {

                clearInterval(timerInterval);

                alert("Time is over! Your exam will be submitted automatically.");

                submitExamination();

            }

        }, 250);

    }

    function updateTimerDisplay() {

        const minutes = Math.floor(
            remainingTime / 60
        );

        const seconds = remainingTime % 60;

        timerElement.textContent =
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

        if (remainingTime <= 60) {

            timerElement.style.color = "#dc2626";

        } else {

            timerElement.style.color = "";

        }

    }

    /* ======================================
       DISPLAY QUESTION
    ====================================== */

    function renderQuestion() {

        if (!examActive) return;

        const question = questions[currentQuestion];

        questionText.textContent = question.question;

        optionsContainer.innerHTML = "";

        question.options.forEach(function (option, index) {

            const label = document.createElement("label");

            label.className = "option";

            const radio = document.createElement("input");

            radio.type = "radio";

            radio.name = "answerOption";

            radio.value = index;

            radio.checked =
                selectedAnswers[currentQuestion] === index;

            const text = document.createElement("span");

            text.textContent = option;

            if (radio.checked) {

                label.style.borderColor = "#4f46e5";

                label.style.background = "rgba(79,70,229,0.12)";

            }

            radio.addEventListener("change", function () {

                selectedAnswers[currentQuestion] = index;

                renderQuestion();

            });

            label.appendChild(radio);
            label.appendChild(text);

            optionsContainer.appendChild(label);

        });

        questionCounter.textContent =
            "Question " +
            (currentQuestion + 1) +
            " of " +
            questions.length;

        prevBtn.disabled = currentQuestion === 0;

        nextBtn.disabled =
            currentQuestion === questions.length - 1;

        reviewBtn.textContent =
            reviewQuestions[currentQuestion]
                ? "✅ Remove Review"
                : "🚩 Mark for Review";

        updateProgress();

        renderQuestionPalette();

    }

    /* ======================================
       PREVIOUS QUESTION
    ====================================== */

    prevBtn.addEventListener("click", function () {

        if (!examActive) return;

        if (currentQuestion > 0) {

            currentQuestion--;

            renderQuestion();

        }

    });

    /* ======================================
       NEXT QUESTION
    ====================================== */

    nextBtn.addEventListener("click", function () {

        if (!examActive) return;

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            renderQuestion();

        }

    });

    /* ======================================
       MARK FOR REVIEW
    ====================================== */

    reviewBtn.addEventListener("click", function () {

        if (!examActive) return;

        reviewQuestions[currentQuestion] =
            !reviewQuestions[currentQuestion];

        renderQuestion();

    });

    /* ======================================
       QUESTION PALETTE
    ====================================== */

    function renderQuestionPalette() {

        questionPalette.innerHTML = "";

        questions.forEach(function (_, index) {

            const button = document.createElement("button");

            button.type = "button";

            button.textContent = index + 1;

            if (selectedAnswers[index] !== null) {

                button.classList.add("answered");

            }

            if (reviewQuestions[index]) {

                button.classList.add("review");

            }

            if (index === currentQuestion) {

                button.classList.add("active");

                button.style.outline = "3px solid #818cf8";
                button.style.outlineOffset = "2px";

            }

            button.setAttribute(
                "aria-label",
                "Go to question " + (index + 1)
            );

            button.addEventListener("click", function () {

                if (!examActive) return;

                currentQuestion = index;

                renderQuestion();

            });

            questionPalette.appendChild(button);

        });

    }

    /* ======================================
       UPDATE PROGRESS
    ====================================== */

    function updateProgress() {

        const answered = selectedAnswers.filter(
            answer => answer !== null
        ).length;

        const percentage =
            Math.round((answered / questions.length) * 100);

        progressText.textContent =
            percentage + "% Answered";

        progressBar.style.width =
            percentage + "%";

        const progressTrack = progressBar.parentElement;

        progressTrack.setAttribute(
            "aria-valuenow",
            percentage
        );

    }

    /* ======================================
       MANUAL EXAM SUBMISSION
    ====================================== */

    submitBtn.addEventListener("click", function () {

        if (!examActive) return;

        const unanswered = selectedAnswers.filter(
            answer => answer === null
        ).length;

        let message = "Are you sure you want to submit your examination?";

        if (unanswered > 0) {

            message =
                "You have " +
                unanswered +
                " unanswered questions.\n\n" +
                message;

        }

        if (confirm(message)) {

            submitExamination();

        }

    });

    /* ======================================
       SUBMIT EXAMINATION
    ====================================== */

    function submitExamination() {

        if (!examActive) return;

        examActive = false;

        clearInterval(timerInterval);

        examSection.classList.add("hidden");

        resultSection.classList.remove("hidden");

        calculateResult();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    /* ======================================
       CALCULATE RESULT
    ====================================== */

    function calculateResult() {

        let correct = 0;
        let wrong = 0;
        let skipped = 0;

        questions.forEach(function (question, index) {

            const answer = selectedAnswers[index];

            if (answer === null) {

                skipped++;

            } else if (answer === question.answer) {

                correct++;

            } else {

                wrong++;

            }

        });

        const totalQuestions = questions.length;

        const percentage = Math.round(
            (correct / totalQuestions) * 100
        );

        const passed = percentage >= 40;

        resultStudent.textContent =
            studentName +
            " | " +
            rollNumber +
            " | " +
            selectedSubject;

        scorePercentage.textContent =
            percentage + "%";

        correctCount.textContent = correct;

        wrongCount.textContent = wrong;

        skippedCount.textContent = skipped;

        totalScore.textContent =
            correct + "/" + totalQuestions;

        if (passed) {

            resultStatus.textContent =
                "🎉 Congratulations! You Passed!";

            resultStatus.style.color = "#16a34a";

        } else {

            resultStatus.textContent =
                "📚 Keep Practicing! You Can Improve.";

            resultStatus.style.color = "#dc2626";

        }

        answerReview.classList.add("hidden");

        answerReviewBtn.textContent =
            "📋 Review Answers";

        generateAnswerReview();

    }

    /* ======================================
       ANSWER REVIEW
    ====================================== */

    function generateAnswerReview() {

        answerReview.innerHTML = "";

        const heading = document.createElement("h2");

        heading.textContent = "📋 Detailed Answer Review";

        heading.style.marginBottom = "25px";

        answerReview.appendChild(heading);

        questions.forEach(function (question, index) {

            const card = document.createElement("div");

            card.style.padding = "20px";
            card.style.marginBottom = "15px";

            card.style.borderRadius = "12px";
            card.style.background = "var(--card)";
            card.style.border = "1px solid var(--border)";

            const title = document.createElement("h3");

            title.textContent =
                "Q" + (index + 1) + ". " + question.question;

            title.style.marginBottom = "12px";

            card.appendChild(title);

            const studentAnswer = selectedAnswers[index];

            let answerText = "Not Answered";

            if (studentAnswer !== null) {

                answerText = question.options[studentAnswer];

            }

            const yourAnswer = document.createElement("p");

            yourAnswer.textContent =
                "Your Answer: " + answerText;

            yourAnswer.style.marginBottom = "8px";

            const correctAnswer = document.createElement("p");

            correctAnswer.textContent =
                "Correct Answer: " +
                question.options[question.answer];

            correctAnswer.style.color = "#16a34a";

            correctAnswer.style.fontWeight = "600";

            card.appendChild(yourAnswer);
            card.appendChild(correctAnswer);

            if (studentAnswer === question.answer) {

                card.style.borderLeft = "5px solid #16a34a";

            } else {

                card.style.borderLeft = "5px solid #dc2626";

            }

            answerReview.appendChild(card);

        });

    }

    /* ======================================
       SHOW / HIDE ANSWER REVIEW
    ====================================== */

    answerReviewBtn.addEventListener("click", function () {

        answerReview.classList.toggle("hidden");

        if (answerReview.classList.contains("hidden")) {

            answerReviewBtn.textContent =
                "📋 Review Answers";

        } else {

            answerReviewBtn.textContent =
                "❌ Hide Answer Review";

        }

    });

    /* ======================================
       RESTART EXAMINATION
    ====================================== */

    restartBtn.addEventListener("click", function () {

        clearInterval(timerInterval);

        examActive = false;

        questions = [];

        selectedAnswers = [];

        reviewQuestions = [];

        currentQuestion = 0;

        remainingTime = EXAM_DURATION;

        examSection.classList.add("hidden");
        resultSection.classList.add("hidden");

        registrationSection.classList.remove("hidden");
        featuresSection.classList.remove("hidden");
        instructionsSection.classList.remove("hidden");

        registrationForm.reset();

        answerReview.classList.add("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    /* ======================================
       END
    ====================================== */

});
