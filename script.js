/*Tasks
1. HTML Setup:
Create a basic HTML structure with the following elements:
● The question text.
● Four buttons for answer choices.
● An element to display feedback after an answer is selected.
● A “Next Question” button to move onto the next question.

2. JavaScript Functionality:
● Display Question:
○ Use an array of question objects, each containing:
■ A question string.
■ An array of four answer choices.
■ The index of the correct answer.
● Handle Answer Selection:
○ Add click event listeners to the answer buttons.
○ When a button is clicked, check if the selected answer is correct and
update the feedback element accordingly.
○ Disable all answer buttons after a selection to prevent further clicks.
● Next Question:
○ Attach an event listener to the "Next Question" button.
○ When clicked, load the next question and re-enable the answer
buttons.
 */

const questions = [
  {
    question: "Who is the author of A Court of Throns and Roses?",
    answers: [
      "Sarah Hamilton", "Sarah J Maas", "Nesta Maas", "Sammy Jammy Moo"],
    correctAnswer: 1
  },
  {
    question: "Who is the main love interest in ACOTAR?",
    answers: ["Rhysand", "Me", "Lucien", "Tamlin"],
    correctAnswer: 3
  },
  {
    question: "What was the answer to the riddle Amarantha gave to Feyre?",
    answers: ["Spring", "Trust", "Love", "Money"],
    correctAnswer: 2
  },
  {
    question: "Who did Feyre see when she first tried to escape the Spring Court?",
    answers: ["Her Father", "Nesta", "Elain", "Herself"],
    correctAnswer: 0
  }
];

let currentQuestion = 0;

/*HTML elemenbts */

const questionId = document.getElementById("question");
const answerButton = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next");

/* Load question */
function loadQuestion() {
  const q = questions[currentQuestion];
  questionId.textContent = q.question;
  feedback.textContent = "";

  answerButton.forEach((button, index) => {
    button.textContent = q.answers[index];
    button.disabled = false;
  });
}

/* Answer check */
function checkAnswer(index) {
  if (index === questions[currentQuestion].correctAnswer) {
    feedback.textContent = "Correct Answer!";
  } else {
    feedback.textContent = "Incorrect Answer!";
  }

  answerButton.forEach(button => {
    button.disabled = true;
  });
}

/* Click buttons */
answerButton.forEach((button, index) => {
  button.addEventListener("click", function () {
    checkAnswer(index);
  });
});

/* Next question Button */
nextButton.addEventListener("click", function () {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionId.textContent = "Quiz Finished!";
    feedback.textContent = "";
    answerButton.forEach(button => button.disabled = true);
    nextButton.disabled = true;
  }
});

loadQuestion();