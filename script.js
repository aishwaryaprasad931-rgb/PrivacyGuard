
// PRIVACY CHECKLIST
const tasks = [
    "Use a strong and unique password",
    "Enable two-factor authentication",
    "Review social media privacy settings",
    "Check app camera and microphone permissions",
    "Avoid clicking suspicious links",
    "Keep devices and applications updated",
    "Avoid sharing OTPs and sensitive information",
    "Review account login activity"
];

let completedTasks = JSON.parse(
    localStorage.getItem("privacyTasks") || "[]"
);

const checklistItems = document.getElementById("checklistItems");

function renderChecklist() {
    checklistItems.innerHTML = "";

    tasks.forEach((task, index) => {
        const label = document.createElement("label");
        label.className = "check-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completedTasks.includes(index);

        const span = document.createElement("span");
        span.textContent = task;

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                if (!completedTasks.includes(index)) {
                    completedTasks.push(index);
                }
            } else {
                completedTasks = completedTasks.filter(
                    item => item !== index
                );
            }

            localStorage.setItem(
                "privacyTasks",
                JSON.stringify(completedTasks)
            );

            updateDashboard();
        });

        label.append(checkbox, span);
        checklistItems.appendChild(label);
    });
}

// DASHBOARD
function updateDashboard() {
    const total = tasks.length;
    const completed = completedTasks.length;
    const percentage = Math.round((completed / total) * 100);

    document.getElementById("score").textContent =
        percentage + "%";

    document.getElementById("completed").textContent =
        completed;

    document.getElementById("pending").textContent =
        total - completed;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% completed";

    let message = "Start your privacy check to improve your score.";

    if (percentage === 100) {
        message = "Excellent! You have completed all privacy checklist actions.";
    } else if (percentage >= 60) {
        message = "Great progress! Keep strengthening your digital habits.";
    } else if (percentage >= 30) {
        message = "Good start! Complete more actions to improve your score.";
    }

    document.getElementById("healthMessage").textContent = message;

    const nextTask = tasks.find(
        (_, index) => !completedTasks.includes(index)
    );

    document.getElementById("recommendation").textContent =
        nextTask
            ? "Recommended next step: " + nextTask
            : "All checklist actions completed! Continue reviewing your privacy settings regularly.";
}

// PASSWORD CHECKER
const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const percentage = (score / 6) * 100;

    strengthBar.style.width = percentage + "%";

    let strength = "Weak";

    if (password.length === 0) {
        strength = "Not checked";
    } else if (score <= 2) {
        strength = "Weak";
    } else if (score <= 4) {
        strength = "Moderate";
    } else if (score === 5) {
        strength = "Strong";
    } else {
        strength = "Very Strong";
    }

    strengthText.textContent = "Strength: " + strength;

    const colors = {
        "Weak": "#e55353",
        "Moderate": "#e8a33c",
        "Strong": "#3498db",
        "Very Strong": "#24a86b",
        "Not checked": "#6955e8"
    };

    strengthBar.style.background =
        colors[strength];
});

// SHOW / HIDE PASSWORD
document.getElementById("togglePassword").addEventListener(
    "click", function () {
        const visible = passwordInput.type === "text";

        passwordInput.type = visible ? "password" : "text";
        this.textContent = visible ? "Show" : "Hide";
    }
);

// PHISHING QUIZ
const questions = [
    {
        question: "You receive an email saying your bank account will be blocked. It asks you to click an unfamiliar link. What should you do?",
        answers: [
            "Click the link immediately",
            "Verify through the bank's official website or app",
            "Share your password with the sender"
        ],
        correct: 1,
        explanation: "Correct! Never trust unexpected links. Contact your bank through its official channels."
    },
    {
        question: "Someone calls claiming to be from technical support and asks for your OTP. What should you do?",
        answers: [
            "Share the OTP",
            "Ask them to wait",
            "Never share the OTP and end the call"
        ],
        correct: 2,
        explanation: "Correct! OTPs are confidential. Genuine support staff should not ask you to reveal them."
    },
    {
        question: "Which is the safest password practice?",
        answers: [
            "Use the same password everywhere",
            "Use unique, long passwords for different accounts",
            "Use your birth date"
        ],
        correct: 1,
        explanation: "Correct! Unique passwords reduce the impact of an account compromise."
    },
    {
        question: "You find a suspicious attachment in an unexpected email. What should you do?",
        answers: [
            "Download and open it",
            "Forward it to everyone",
            "Avoid opening it and verify the sender"
        ],
        correct: 2,
        explanation: "Correct! Unexpected attachments can contain malicious software."
    },
    {
        question: "What adds another layer of account protection?",
        answers: [
            "Two-factor authentication",
            "Sharing passwords with friends",
            "Disabling security updates"
        ],
        correct: 0,
        explanation: "Correct! Two-factor authentication adds another verification step."
    }
];

let currentQuestion = 0;
let quizScore = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedback = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    feedback.textContent = "";
    nextButton.hidden = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        } else if (index === selected) {
            button.classList.add("wrong");
        }
    });

    if (selected === q.correct) {
        quizScore++;
        feedback.textContent = "✓ " + q.explanation;
        feedback.style.color = "#24a86b";
    } else {
        feedback.textContent = "✗ Incorrect. " + q.explanation;
        feedback.style.color = "#e55353";
    }

    document.getElementById("quizScore").textContent =
        quizScore;

    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Restart Quiz ↻"
            : "Next Question →";
}

nextButton.addEventListener("click", () => {
    if (currentQuestion === questions.length - 1) {
        currentQuestion = 0;
        quizScore = 0;
        document.getElementById("quizScore").textContent = 0;
    } else {
        currentQuestion++;
    }

    loadQuestion();
});

// DARK / LIGHT MODE
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("privacyTheme") === "dark") {
    document.body.classList.add("dark");
}

function updateThemeButton() {
    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
}

updateThemeButton();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("privacyTheme", theme);
    updateThemeButton();
});

// ACTIVE NAVIGATION
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// INITIALIZE
renderChecklist();
updateDashboard();
loadQuestion();
