const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Mode Logic", "None"],
    answer: 0
  },
  {
    question: "Which language styles a webpage?",
    options: ["Python", "CSS", "Java", "C++"],
    answer: 1
  },
  {
    question: "What does JS stand for?",
    options: ["Java Style", "JavaScript", "Junior Script", "None"],
    answer: 1
  },
  {
    question: "Which tag is used for headings in HTML?",
    options: ["<p>", "<head>", "<h1>", "<title>"],
    answer: 2
  }
];

let current = 0, score = 0, answered = false;

function loadQuestion() {
  answered = false;
  const q = questions[current];
  document.getElementById("question").textContent = q.question;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "option-btn";
    btn.onclick = () => checkAnswer(i, btn, q.answer);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, btn, correct) {
  if (answered) return;
  answered = true;
  const buttons = document.querySelectorAll(".option-btn");
  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("question-box").classList.add("hidden");
    document.getElementById("next-btn").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");
    document.getElementById("score-text").textContent =
      `You scored ${score} out of ${questions.length}!`;
  }
}

function restartQuiz() {
  current = 0; score = 0;
  document.getElementById("question-box").classList.remove("hidden");
  document.getElementById("next-btn").classList.remove("hidden");
  document.getElementById("result").classList.add("hidden");
  loadQuestion();
}

loadQuestion();
