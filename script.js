
const mathQuestions = [
    {
        question: "If 2x + 5 = 17, what is the value of x?",
        answers: ["4", "5", "6", "7"],
        correct: 2,
        explanation: "Subtract 5 from both sides to get 2x = 12. Then divide by 2. The answer is x = 6."
    },
    {
        question: "A line passes through the points (2, 3) and (4, 7). What is its slope?",
        answers: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "Slope = (7 - 3) / (4 - 2) = 4 / 2 = 2."
    },
    {
        question: "What is 20% of 80?",
        answers: ["8", "12", "16", "20"],
        correct: 2,
        explanation: "Convert 20% to 0.20 and multiply: 0.20 × 80 = 16."
    },
    {
        question: "If x² = 49 and x is positive, what is x?",
        answers: ["5", "6", "7", "8"],
        correct: 2,
        explanation: "Take the square root of both sides. Since x is positive, x = 7."
    },
    {
        question: "A function is defined by y = 3x + 2. What is y when x = 4?",
        answers: ["10", "12", "14", "16"],
        correct: 2,
        explanation: "Substitute 4 for x: y = 3(4) + 2 = 12 + 2 = 14."
    }
];

const readingQuestions = [
    {
        question: "Choose the sentence with correct subject-verb agreement.",
        answers: [
            "The students studies every day.",
            "The students study every day.",
            "The students studying every day.",
            "The students has studied every day."
        ],
        correct: 1,
        explanation: "Students is plural, so it uses the plural verb study."
    },
    {
        question: "Which word best completes the sentence? The scientist's results were _____ because several experiments produced the same outcome.",
        answers: [
            "unreliable",
            "consistent",
            "uncertain",
            "unrelated"
        ],
        correct: 1,
        explanation: "Consistent means that the results stayed similar across experiments."
    },
    {
        question: "Choose the correctly punctuated sentence.",
        answers: [
            "Before the test started the students reviewed their notes.",
            "Before the test started, the students reviewed their notes.",
            "Before, the test started the students reviewed their notes.",
            "Before the test, started the students reviewed their notes."
        ],
        correct: 1,
        explanation: "An introductory phrase is followed by a comma before the main clause."
    },
    {
        question: "Which transition best completes the sentence? The first experiment failed. _____, the researchers adjusted their method and tried again.",
        answers: [
            "Similarly",
            "For example",
            "However",
            "Therefore"
        ],
        correct: 2,
        explanation: "However shows a contrast between the failed experiment and the researchers' next action."
    },
    {
        question: "Choose the correct verb: Neither of the students _____ finished the assignment.",
        answers: [
            "have",
            "has",
            "are",
            "were"
        ],
        correct: 1,
        explanation: "Neither is singular in this sentence, so the correct verb is has."
    }
];

const startButton = document.getElementById("startButton");
const headerPractice = document.getElementById("headerPractice");

const mathButton = document.getElementById("mathButton");
const readingButton = document.getElementById("readingButton");

const practiceSection = document.getElementById("practice");
const quizSection = document.getElementById("quizSection");
const resultsSection = document.getElementById("resultsSection");

const quizSubject = document.getElementById("quizSubject");
const questionNumber = document.getElementById("questionNumber");
const questionCount = document.getElementById("questionCount");
const questionProgress = document.getElementById("questionProgress");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");

const feedback = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");

const submitAnswer = document.getElementById("submitAnswer");
const nextQuestion = document.getElementById("nextQuestion");

const backButton = document.getElementById("backButton");
const retryButton = document.getElementById("retryButton");
const resultsHome = document.getElementById("resultsHome");

let currentQuestions = [];
let currentQuestionIndex = 0;
let selectedAnswer = null;
let correctAnswers = 0;
let currentSubject = "";

let progress = JSON.parse(
    localStorage.getItem("brightRouteProgress")
) || {
    sessions: 0,
    correct: 0,
    answered: 0
};

// Start a practice session
function startQuiz(subject) {

    currentSubject = subject;

    if (subject === "Math") {
        currentQuestions = mathQuestions;
        quizSubject.textContent = "SAT Math Practice";
    } else {
        currentQuestions = readingQuestions;
        quizSubject.textContent = "Reading and Writing Practice";
    }

    currentQuestionIndex = 0;
    correctAnswers = 0;

    practiceSection.hidden = true;
    resultsSection.hidden = true;
    quizSection.hidden = false;

    displayQuestion();

    quizSection.scrollIntoView({
        behavior: "smooth"
    });
}

// Display the current question
function displayQuestion() {

    const question = currentQuestions[currentQuestionIndex];

    selectedAnswer = null;

    questionNumber.textContent =
        "Question " + (currentQuestionIndex + 1);

    questionCount.textContent =
        (currentQuestionIndex + 1) + " of " + currentQuestions.length;

    questionProgress.style.width =
        ((currentQuestionIndex + 1) / currentQuestions.length * 100) + "%";

    questionText.textContent = question.question;

    answerOptions.innerHTML = "";

    feedback.hidden = true;
    feedback.className = "feedback";

    submitAnswer.hidden = false;
    submitAnswer.disabled = true;
    nextQuestion.hidden = true;

    question.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        answerOptions.appendChild(button);

    });
}

// Select an answer
function selectAnswer(index) {

    selectedAnswer = index;

    const buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach(function(button, buttonIndex) {

        button.classList.remove("selected");

        if (buttonIndex === index) {
            button.classList.add("selected");
        }

    });

    submitAnswer.disabled = false;
}

// Check the selected answer
function checkAnswer() {

    if (selectedAnswer === null) {
        return;
    }

    const question = currentQuestions[currentQuestionIndex];
    const buttons = answerOptions.querySelectorAll(".answer-option");

    const isCorrect = selectedAnswer === question.correct;

    if (isCorrect) {
        correctAnswers++;
    }

    buttons.forEach(function(button, index) {

        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        } else if (index === selectedAnswer) {
            button.classList.add("incorrect");
        }

    });

    feedback.hidden = false;

    if (isCorrect) {

        feedbackTitle.textContent = "Correct!";
        feedback.classList.add("correct-feedback");

    } else {

        feedbackTitle.textContent = "Not quite. Keep learning!";
        feedback.classList.add("incorrect-feedback");

    }

    feedbackText.textContent = question.explanation;

    submitAnswer.hidden = true;
    nextQuestion.hidden = false;

    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextQuestion.textContent = "See My Results";
    } else {
        nextQuestion.textContent = "Next Question →";
    }

}

// Move to the next question
function moveToNextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        displayQuestion();
    } else {
        finishQuiz();
    }

}

// Finish the practice session

function finishQuiz() {

    progress.sessions = progress.sessions + 1;
    progress.correct = progress.correct + correctAnswers;
    progress.answered = progress.answered + currentQuestions.length;

    localStorage.setItem(
        "brightRouteProgress",
        JSON.stringify(progress)
    );

    updateProgress();

    quizSection.hidden = true;
    resultsSection.hidden = false;

    document.getElementById("finalScore").textContent =
        correctAnswers + "/" + currentQuestions.length;

    const percentage = Math.round(
        (correctAnswers / currentQuestions.length) * 100
    );

    document.getElementById("resultMessage").textContent =
        "You answered " + percentage +
        "% of the questions correctly. Keep practicing to improve!";

    resultsSection.scrollIntoView({
        behavior: "smooth"
    });

}


// Update the progress section
function updateProgress() {

    document.getElementById("sessionsCount").textContent =
        progress.sessions;

    document.getElementById("questionsAnswered").textContent =
        progress.answered;

    let average = 0;

    if (progress.answered > 0) {
        average = Math.round(
            (progress.correct / progress.answered) * 100
        );
    }

    document.getElementById("averageScore").textContent =
        average + "%";

}

// Return to subject selection
function showSubjects() {

    quizSection.hidden = true;
    resultsSection.hidden = true;
    practiceSection.hidden = false;

    practiceSection.scrollIntoView({
        behavior: "smooth"
    });

}

// Reset saved progress
function resetProgress() {

    const confirmed = confirm(
        "Are you sure you want to reset your practice progress?"
    );

    if (confirmed) {

        progress = {
            sessions: 0,
            correct: 0,
            answered: 0
        };

        localStorage.setItem(
            "brightRouteProgress",
            JSON.stringify(progress)
        );

        updateProgress();

    }

}

// Button event listeners
startButton.addEventListener("click", function() {
    practiceSection.scrollIntoView({ behavior: "smooth" });
});

headerPractice.addEventListener("click", function() {
    practiceSection.scrollIntoView({ behavior: "smooth" });
});

mathButton.addEventListener("click", function() {
    startQuiz("Math");
});

readingButton.addEventListener("click", function() {
    startQuiz("Reading");
});

submitAnswer.addEventListener("click", checkAnswer);

nextQuestion.addEventListener("click", moveToNextQuestion);

backButton.addEventListener("click", showSubjects);

retryButton.addEventListener("click", function() {
    startQuiz(currentSubject);
});

resultsHome.addEventListener("click", showSubjects);

document.getElementById("resetProgress").addEventListener(
    "click",
    resetProgress
);

// Load saved progress when the website opens

function updateProgress() {

    document.getElementById("sessionsCount").textContent =
        progress.sessions;

    document.getElementById("questionsAnswered").textContent =
        progress.answered;

    let average = 0;

    if (progress.answered > 0) {
        average = Math.round(
            (progress.correct / progress.answered) * 100
        );
    }

    document.getElementById("averageScore").textContent =
        average + "%";

}
