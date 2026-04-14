// Enables strict mode - prevents the use of undeclared variables and other
"use strict";

// ---- DOM elements ----
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const currentQuestionEl = document.getElementById("current-question");
const totalQuestionEl = document.getElementById("total-question");
const nextButtonEl = document.getElementById("next-btn");
const errorMessageEl = document.getElementById("error-message");

const scoreEl = document.getElementById("score");
const totalScoreEl = document.getElementById("total-score");
const retryButtonEl = document.getElementById("retry-btn");
const resultImageEl = document.getElementById("result-img");

const quizView = document.getElementById("quiz");
const resultView = document.getElementById("result");

// ---- Questions ----
// Quiz questions with answer options and correct answer index
const questions = [
	{
		question: "Vad är huvudstaden i Sverige?",
		answers: ["Göteborg", "Stockholm", "Malmö", "Uppsala"],
		correctAnswer: 1
	},
	{
		question: "Vilket grundämne har kemisk beteckning O?",
		answers: ["Guld", "Syre", "Silver", "Väte"],
		correctAnswer: 1
	},
	{
		question: "Hur många ben har en spindel?",
		answers: ["6", "8", "10", "12"],
		correctAnswer: 1
	},
	{
		question: "Vilken planet är närmast solen?",
		answers: ["Venus", "Mars", "Merkurius", "Jorden"],
		correctAnswer: 2
	},
	{
		question: "Vad är 5 + 7?",
		answers: [10, 11, 12, 13],
		correctAnswer: 2
	},
	{
		question: "Vilket språk talas främst i Brasilien?",
		answers: ["Spanska", "Portugisiska", "Engelska", "Franska"],
		correctAnswer: 1
	},
	{
		question: "Vilket djur är känt som 'djungelns konung'?",
		answers: ["Tiger", "Lejon", "Elefant", "Gorilla"],
		correctAnswer: 1
	},
	{
		question: "Vilken färg får man om man blandar blått och gult?",
		answers: ["Grön", "Lila", "Orange", "Röd"],
		correctAnswer: 0
	},
	{
		question: "Hur många dagar har ett skottår?",
		answers: [364, 365, 366, 367],
		correctAnswer: 2
	},
	{
		question: "Vilket hav ligger väster om Sverige?",
		answers: ["Östersjön", "Nordsjön", "Medelhavet", "Svarta havet"],
		correctAnswer: 1
	}
];

// ---- State ----
let currentQuestionIndex = 0;
let score = 0;

// ---- Functions ----
// Updates the question number display
const updateProgress = () => {
	currentQuestionEl.textContent = currentQuestionIndex + 1;
	totalQuestionEl.textContent = questions.length;
}

// Checks if the chosen answer is correct and updates the score

const checkAnswer = (chosenIndex) => {
	const questionObject = questions[currentQuestionIndex];
	const correctAnswer = questionObject.correctAnswer;

	if (chosenIndex === correctAnswer) {
		score++;
		return true
	}
	return false;
}

// Toggles between two views
const showView = (viewToShow, viewToHide) => {
	viewToShow.classList.remove("d-none");
	viewToHide.classList.add("d-none");
}

// Displays the result view with the final score and emoji based on performance
const showResult = () => {
	showView(resultView, quizView);
	scoreEl.textContent = score;
	totalScoreEl.textContent = questions.length;

	if (score === 0) {
		resultImageEl.textContent = "🤡";
	} else if (score >= 7) {
		resultImageEl.textContent = "🎉";
	} else {
		resultImageEl.textContent = "🌝";
	}
}

// Renders the current question and its answer buttons
const showQuestion = () => {
	const questionObject = questions[currentQuestionIndex];

	questionEl.textContent = questionObject.question;
	updateProgress();

	answersEl.innerHTML = "";

	questionObject.answers.forEach((answer, index) => {
		// Creates a button element for each answer option
		const answerEl = document.createElement("button");
		answerEl.classList.add("list-group-item", "list-group-item-action");
		answerEl.textContent = answer;

		// Checks the answer and updates button colors when clicked
		answerEl.addEventListener("click", () => {
			const isCorrect = checkAnswer(index);

			if (isCorrect) {
				answerEl.classList.add("bg-success-subtle");
			} else {
				answerEl.classList.add("bg-danger-subtle");
				answersEl.querySelectorAll("button")[questionObject.correctAnswer].classList.add("bg-success-subtle");
			}

			// Disables all answer buttons after an answer has been selected
			answersEl.querySelectorAll("button").forEach(btn => btn.disabled = true);
		});

		answersEl.appendChild(answerEl);

	});
}

// Advances to the next question or shows the result if all questions are answered
const nextQuestion = () => {
	currentQuestionIndex++;

	if (currentQuestionIndex < questions.length) {
		showQuestion();
	} else {
		showResult();
	}
}

// Resets state and starts the quiz from the beginning
const initQuiz = () => {
	currentQuestionIndex = 0;
	score = 0;

	showQuestion();
}

// Returns true if the user has already answered the current question
const hasAnswered = () => answersEl.querySelector("button:disabled") !== null;

// ---- Event listeners ----
// Advances to the next question, or shows an error if no answer has been selected
nextButtonEl.addEventListener("click", () => {
	errorMessageEl.textContent = "";

	if (hasAnswered()) {
		nextQuestion();
	} else {
		errorMessageEl.textContent = "Du måste välja ett svar."
	}
})

// Resets the quiz and returns to the quiz view
retryButtonEl.addEventListener("click", () => {
	showView(quizView, resultView);
	initQuiz();
})

// ---- Start ----
initQuiz();