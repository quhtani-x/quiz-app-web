// my questions, each has the answers and which index is right
const QUESTIONS = [
  {
    q: "What does HTML stand for?",
    a: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language"],
    correct: 0,
  },
  {
    q: "Which language runs in a web browser?",
    a: ["Python", "JavaScript", "C++"],
    correct: 1,
  },
  {
    q: "What year was the first iPhone released?",
    a: ["2005", "2007", "2010"],
    correct: 1,
  },
  {
    q: "What does CSS mainly do?",
    a: ["Store data", "Style the page", "Run the server"],
    correct: 1,
  },
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const statusEl = document.getElementById("status");

let current = 0;
let score = 0;

function show() {
  const item = QUESTIONS[current];
  questionEl.textContent = `${current + 1}. ${item.q}`;
  answersEl.innerHTML = "";

  item.a.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.onclick = () => pick(i, btn);
    answersEl.appendChild(btn);
  });
}

function pick(i, btn) {
  const item = QUESTIONS[current];
  // lock the buttons so you cant click twice
  [...answersEl.children].forEach((b) => (b.disabled = true));

  if (i === item.correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    // also show which one was right
    answersEl.children[item.correct].classList.add("correct");
  }

  // move to next after a short pause
  setTimeout(next, 800);
}

function next() {
  current++;
  if (current < QUESTIONS.length) {
    show();
  } else {
    // quiz finished
    questionEl.textContent = "done!";
    answersEl.innerHTML = "";
    statusEl.textContent = `you scored ${score}/${QUESTIONS.length}`;
  }
}

show();
