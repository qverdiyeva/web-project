
// 1. HTML elementlerini secirik

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const subjectHeading = document.getElementById("subjectHeading");
const subjectList = document.getElementById("subjectList");

const questionCount = document.getElementById("questionCount");
const questionText = document.getElementById("questionText");

const answersContainer = document.getElementById("answers");
const progressFill = document.getElementById("progressFill");

const submitButton = document.getElementById("submitButton");
const errorMessage = document.getElementById("errorMessage");

const resultSubject = document.getElementById("resultSubject");
const scoreElement = document.getElementById("score");
const scoreTotal = document.getElementById("scoreTotal");

const themeSwitch = document.getElementById("themeSwitch");


// 2. Quiz variables.

let quizzes = [];
let currentQuiz = null;
let currentQuestionIndex = 0;
let selectedAnswer = null;
let score = 0;
let answerChecked = false;


// 3. Subject icons

const subjectClasses = {
    HTML: "html",
    CSS: "css",
    JavaScript: "javascript",
    Accessibility: "accessibility"
};

const subjectIcons = {
    HTML: "./assets/images/icon-html.svg",
    CSS: "./assets/images/icon-css.svg",
    JavaScript: "./assets/images/icon-js.svg",
    Accessibility: "./assets/images/icon-accessibility.svg"
};


// 4. We load the questions from the JSON file.

async function loadQuizzes() {
    try {
        const response = await fetch("./starter-code/data.json");

        if (!response.ok) {
            throw new Error("JSON fayli tapilmadi");
        }

        const data = await response.json();

        quizzes = data.quizzes;

        console.log("Suallar ugurla yuklendi!");

    } catch (error) {
        console.error("Xeta:", error);

        subjectList.innerHTML =
            "<p>Suallar yuklenmedi. data.json faylini yoxlayin.</p>";
    }
}


// 5. We create the subject icon.

function subjectIcon(title) {
    return `
        <span class="subject-icon ${subjectClasses[title]}">
            <img src="${subjectIcons[title]}" alt="">
        </span>
    `;
}


// 6. We show the selected subject at the top.

function showSubjectHeading(title) {
    subjectHeading.innerHTML = `
        ${subjectIcon(title)}
        <span>${title}</span>
    `;
}


// 7. When you click on a subject, the quiz starts.

function startQuiz(title) {

    currentQuiz = quizzes.find(
        quiz => quiz.title === title
    );

    if (!currentQuiz) {
        return;
    }

    currentQuestionIndex = 0;
    selectedAnswer = null;
    score = 0;
    answerChecked = false;

    showSubjectHeading(title);

    welcomeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    renderQuestion();
}


// 8. We display the question and answer options on the screen.

function renderQuestion() {

    const question =
        currentQuiz.questions[currentQuestionIndex];

    selectedAnswer = null;
    answerChecked = false;

    questionCount.textContent =
        `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;

    questionText.textContent = question.question;

    progressFill.style.width =
        `${((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100}%`;

    answersContainer.innerHTML = "";

    errorMessage.classList.add("hidden");

    submitButton.textContent = "Submit answer";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        button.innerHTML = `
            <span class="answer-letter">${"ABCD"[index]}</span>
            <span class="answer-text"></span>
        `;

        button.querySelector(".answer-text").textContent = option;

        button.addEventListener("click", function () {
            selectAnswer(button, option);
        });

        answersContainer.appendChild(button);

    });
}


// 9. The user selects an answer.

function selectAnswer(button, option) {

    if (answerChecked) {
        return;
    }

    selectedAnswer = option;

    errorMessage.classList.add("hidden");

    document.querySelectorAll(".answer-option").forEach(item => {
        item.classList.remove("selected");
    });

    button.classList.add("selected");
}


// 10. We check the answer.

function submitAnswer() {

    if (!selectedAnswer) {

        errorMessage.classList.remove("hidden");

        return;
    }

    // We check the answer on the first click.

    if (!answerChecked) {

        answerChecked = true;

        const question =
            currentQuiz.questions[currentQuestionIndex];

        const isCorrect =
            selectedAnswer === question.answer;

        if (isCorrect) {
            score++;
        }

        // We show correct and incorrect answers.

        document.querySelectorAll(".answer-option").forEach(button => {

            const optionText =
                button.querySelector(".answer-text").textContent;

            button.disabled = true;

            if (optionText === question.answer) {

                button.classList.add("correct");

                button.insertAdjacentHTML(
                    "beforeend",
                    '<img class="status-icon" src="./assets/images/icon-correct.svg" alt="Correct">'
                );

            } else if (optionText === selectedAnswer) {

                button.classList.add("incorrect");

                button.insertAdjacentHTML(
                    "beforeend",
                    '<img class="status-icon" src="./assets/images/icon-incorrect.svg" alt="Incorrect">'
                );

            }

        });

        if (
            currentQuestionIndex ===
            currentQuiz.questions.length - 1
        ) {
            submitButton.textContent = "See my results";
        } else {
            submitButton.textContent = "Next question";
        }

    } else {

        // We move to the next question.

        if (
            currentQuestionIndex <
            currentQuiz.questions.length - 1
        ) {

            currentQuestionIndex++;

            renderQuestion();

        } else {

            showResults();

        }
    }
}


// 11. We show the quiz results.

function showResults() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    resultSubject.innerHTML = `
        ${subjectIcon(currentQuiz.title)}
        <span>${currentQuiz.title}</span>
    `;

    scoreElement.textContent = score;

    scoreTotal.textContent =
        `out of ${currentQuiz.questions.length}`;
}


// 12. We return to the home page.

function goHome() {

    resultScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");

    welcomeScreen.classList.remove("hidden");

    subjectHeading.innerHTML = "";

    currentQuiz = null;
}


// 13. Clicking on the subject buttons.

subjectList.addEventListener("click", function (event) {

    const button = event.target.closest("[data-subject]");

    if (button) {
        startQuiz(button.dataset.subject);
    }

});


// 14. Submit button.

submitButton.addEventListener("click", submitAnswer);


// 15. Play again button

document.getElementById("playAgainButton").addEventListener(
    "click",
    goHome
);


// 16. Dark and Light mode

themeSwitch.addEventListener("click", function () {

    const isLight =
        document.body.classList.toggle("light");

    themeSwitch.setAttribute(
        "aria-pressed",
        String(!isLight)
    );

    document.getElementById("sunIcon").src = isLight
        ? "./assets/images/icon-sun-dark.svg"
        : "./assets/images/icon-sun-light.svg";

    document.getElementById("moonIcon").src = isLight
        ? "./assets/images/icon-moon-light.svg"
        : "./assets/images/icon-moon-dark.svg";

});


// 17. We load the questions when the page opens.

loadQuizzes();