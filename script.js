// Quiz Data Example (can add more questions/sets)
const questions = [
  {
    q: "Which of the following statements about inheritance in object-oriented programming is true?",
    options: [" Inheritance allows a subclass to override private members of the superclass.", "Inheritance is used to implement polymorphism and code reuse.", "Multiple inheritance is supported in all programming languages without any ambiguity.", " Inheritance breaks encapsulation by exposing internal details of a class."],
    answer: 1,
    explanation:
      " Inheritance promotes code reuse and supports polymorphism by allowing a subclass to inherit and override methods."
  },
  {
    q: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3,
    explanation: "JavaScript is the only language among these that natively runs in web browsers."
  },
  {
    q: "What does CSS stand for?",
    options: [
      "Central Style Sheet",
      "Cascading Style Sheet",
      "Cascading Simple Sheet",
      "Control Style Sheet"
    ],
    answer: 1,
    explanation: "CSS stands for Cascading Style Sheet."
  },
  {
    q: "What's the ERP component linked to semantic anomaly?",
    options: ["P300", "N400", "FOXP2", "PET"],
    answer: 1,
    explanation: "N400 is the ERP component linked to semantic anomalies."
  },
  {
    q: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: 1,
    explanation: "Binary search runs in O(log n) time complexity."
  },
  {
    q: "Which data structure uses LIFO?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: 1,
    explanation: "Stack uses Last-In-First-Out (LIFO) ordering."
  },
  {
    q: "What does 'null' typeof return in JS?",
    options: ["object", "null", "undefined", "NaN"],
    answer: 0,
    explanation: "typeof null returns 'object' in JavaScript."
  },
  {
    q: "What is the output of 2 + '2' in JavaScript?",
    options: ["4", "22", "undefined", "NaN"],
    answer: 1,
    explanation: "2 + '2' results in string concatenation: '22'."
  }
];

let current = 0;
let selectedAnswers = Array(questions.length).fill(null);

const questionBox = document.getElementById("question-box");
const optionsList = document.getElementById("options");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const explanationBox = document.getElementById("explanation");
const counterEl = document.getElementById("counter");
const questionNumbersEl = document.getElementById("question-numbers");
const resultContainer = document.getElementById("result-container");
const finalScoreEl = document.getElementById("final-score");
const totalQuestionEl = document.getElementById("total-question");
const restartBtn = document.getElementById("restart-btn");

// Compute score
function getScore() {
  let score = 0;
  for (let i = 0; i < questions.length; i++) {
    if (selectedAnswers[i] === questions[i].answer) score++;
  }
  return score;
}

// Show result page
function showResult() {
  document.querySelector(".quiz-body").style.display = "none";
  resultContainer.classList.remove("hidden");
  finalScoreEl.textContent = getScore();
  totalQuestionEl.textContent = questions.length;
}

// Restart logic
restartBtn.onclick = () => {
  selectedAnswers.fill(null);
  current = 0;
  resultContainer.classList.add("hidden");
  document.querySelector(".quiz-body").style.display = "flex";
  renderQuestion(current);
};

// Main rendering function
function renderQuestion(idx) {
  // Question Counter
  counterEl.textContent = `Question ${idx + 1} / ${questions.length}`;
  // Question
  questionBox.innerHTML = `<strong>Question ${idx + 1}</strong><br>${questions[idx].q}`;

  // Options
  optionsList.innerHTML = "";
  questions[idx].options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "";
    if (selectedAnswers[idx] !== null) {
      btn.disabled = true;
      if (i === questions[idx].answer) btn.classList.add("correct");
      if (i === selectedAnswers[idx] && i !== questions[idx].answer)
        btn.classList.add("wrong");
      if (i === selectedAnswers[idx]) btn.classList.add("selected");
    }
    btn.onclick = () => selectOption(i);
    optionsList.appendChild(btn);
  });

  // Explanation
  if (selectedAnswers[idx] !== null)
    explanationBox.innerHTML = questions[idx].explanation;
  else explanationBox.innerHTML = "";

  // Navigation
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = false; // Next always enabled now

  // Highlight question numbers
  renderQuestionNumbers();
}

function selectOption(optIdx) {
  if (selectedAnswers[current] === null) {
    selectedAnswers[current] = optIdx;
    renderQuestion(current);
  }
}

function renderQuestionNumbers() {
  questionNumbersEl.innerHTML = "";
  for (let i = 0; i < questions.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = i + 1;
    btn.onclick = () => {
      current = i;
      renderQuestion(current);
    };
    if (current === i) btn.classList.add("active");
    if (selectedAnswers[i] !== null) btn.classList.add("answered");
    questionNumbersEl.appendChild(btn);
  }
}

prevBtn.onclick = () => {
  if (current > 0) {
    current--;
    renderQuestion(current);
  }
};

nextBtn.onclick = () => {
  if (current < questions.length - 1) {
    current++;
    renderQuestion(current);
  } else {
    showResult();
  }
};

// Initial Render
renderQuestion(current);