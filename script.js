const quickFacts = [
  "Before modern Pennsylvania, the land was a vast wilderness with dense forests.",
  "Important river valleys included the Susquehanna, Delaware, and Ohio.",
  "The Shawnee developed a resilient and adaptable identity through migration.",
  "Colonial expansion and rival tribes created pressure on Native groups.",
  "The Shawnee interacted closely with the Lenape people.",
  "The Iroquois Confederacy had strong political influence in the region.",
  "European immigrants included English Quakers, German settlers, and Scots-Irish settlers.",
  "The Shawnee and settlers traded goods and knowledge to survive harsh winters.",
  "The Three Sisters were corn, beans, and squash.",
  "Cornbread and stews helped people survive winter months.",
  "Venison, black bear, and wild turkey provided important protein.",
  "Hickory nuts, black walnuts, berries, and roots were gathered seasonally.",
  "Shawnee folklore included animal spirits such as the Turtle, Turkey, and Wolf.",
  "Kohkumthena means “Our Grandmother.”",
  "Kohkumthena is a creator spirit who weaves a great net or blanket.",
  "Shawnee storytelling was mainly oral.",
  "Their stories focused on nature, seasons, migration, survival, and clans.",
  "The Shawnee believed in Moneto, also called Monito, the Great Spirit.",
  "Animals, trees, and rivers had spiritual power in Shawnee beliefs.",
  "Shawnee clans were connected to animal guides and social responsibilities."
];

const quizQuestions = [
  {
    question: "What was Pennsylvania like before becoming the modern Keystone State?",
    options: [
      "A vast wilderness with dense forests and powerful rivers",
      "A desert region with few rivers",
      "A large modern city with factories"
    ],
    answer: "A vast wilderness with dense forests and powerful rivers",
    explanation: "Early Pennsylvania was described as a wild land with dense forests and powerful river valleys."
  },
  {
    question: "Which rivers were important in early Pennsylvania?",
    options: [
      "Susquehanna, Delaware, and Ohio",
      "Amazon, Nile, and Ganges",
      "Thames, Seine, and Rhine"
    ],
    answer: "Susquehanna, Delaware, and Ohio",
    explanation: "The Susquehanna, Delaware, and Ohio were important river valleys."
  },
  {
    question: "Why did the Shawnee develop a resilient and adaptable identity?",
    options: [
      "Because of colonial expansion and rival tribes",
      "Because they lived in modern cities",
      "Because they stopped migrating completely"
    ],
    answer: "Because of colonial expansion and rival tribes",
    explanation: "The Shawnee adapted because of pressure from colonial expansion and rival tribes."
  },
  {
    question: "Which Native people interacted closely with the Shawnee in Pennsylvania?",
    options: [
      "The Lenape",
      "The Romans",
      "The Vikings"
    ],
    answer: "The Lenape",
    explanation: "The Shawnee shared territory and interacted closely with the Lenape people."
  },
  {
    question: "Which confederacy had strong political influence in the region?",
    options: [
      "The Iroquois Confederacy",
      "The Roman Empire",
      "The Aztec Triple Alliance"
    ],
    answer: "The Iroquois Confederacy",
    explanation: "The Iroquois Confederacy, also called Haudenosaunee, had strong political influence."
  },
  {
    question: "Which European groups arrived in the late 1600s and 1700s?",
    options: [
      "English Quakers, German settlers, and Scots-Irish settlers",
      "Spanish conquistadors, Vikings, and Romans",
      "French kings, Egyptian traders, and Greek sailors"
    ],
    answer: "English Quakers, German settlers, and Scots-Irish settlers",
    explanation: "The document mentions English Quakers, German settlers, and Scots-Irish settlers."
  },
  {
    question: "What were The Three Sisters?",
    options: [
      "Corn, beans, and squash",
      "Rice, wheat, and potatoes",
      "Venison, turkey, and bear"
    ],
    answer: "Corn, beans, and squash",
    explanation: "The Three Sisters were corn, beans, and squash grown together."
  },
  {
    question: "What foods were part of Shawnee cuisine?",
    options: [
      "Cornbread, stews, venison, wild turkey, berries, roots, and nuts",
      "Pizza, hamburgers, soda, and fries",
      "Only fish and rice"
    ],
    answer: "Cornbread, stews, venison, wild turkey, berries, roots, and nuts",
    explanation: "Shawnee cuisine included cornbread, stews, wild game, berries, roots, and nuts."
  },
  {
    question: "Which animal spirits guided Shawnee clans?",
    options: [
      "Turtle, Turkey, and Wolf",
      "Lion, Horse, and Eagle",
      "Snake, Shark, and Tiger"
    ],
    answer: "Turtle, Turkey, and Wolf",
    explanation: "The document mentions animal spirits such as the Turtle, Turkey, and Wolf."
  },
  {
    question: "Who is Kohkumthena?",
    options: [
      "Our Grandmother, a creator spirit",
      "A European settler",
      "A river in Pennsylvania"
    ],
    answer: "Our Grandmother, a creator spirit",
    explanation: "Kohkumthena means Our Grandmother and is described as a powerful creator spirit."
  },
  {
    question: "What happens when Kohkumthena finishes weaving the great net or blanket?",
    options: [
      "The world will come to an end",
      "The river disappears",
      "The forest turns into a city"
    ],
    answer: "The world will come to an end",
    explanation: "According to the legend, when she finishes weaving it, the world will end."
  },
  {
    question: "How was Shawnee cultural narrative mainly preserved?",
    options: [
      "Through oral stories and historical speeches",
      "Through modern novels written by the Shawnee in the 1700s",
      "Through television programs"
    ],
    answer: "Through oral stories and historical speeches",
    explanation: "Their cultural narrative was preserved through transcribed oral stories and historical speeches."
  },
  {
    question: "What themes appear in Shawnee storytelling?",
    options: [
      "Nature, seasons, migration, survival, clans, and respect for elders",
      "Cars, airplanes, and modern technology",
      "Shopping malls and skyscrapers"
    ],
    answer: "Nature, seasons, migration, survival, clans, and respect for elders",
    explanation: "Their stories focused on nature, seasons, migration, survival, clan identity, and elders."
  },
  {
    question: "Who was Moneto or Monito?",
    options: [
      "The Great Spirit",
      "A Scots-Irish pioneer",
      "A wild turkey hunter"
    ],
    answer: "The Great Spirit",
    explanation: "Moneto, or Monito, was the Supreme Being or Great Spirit in Shawnee belief."
  },
  {
    question: "What had spiritual power in Shawnee cosmogony?",
    options: [
      "Animals, trees, and rivers",
      "Only metal tools",
      "Only written books"
    ],
    answer: "Animals, trees, and rivers",
    explanation: "Moneto gave spiritual power to animals, trees, and rivers."
  }
];

let currentQuestionIndex = 0;
let score = 0;
let answeredQuestions = 0;
let answered = false;

const quickFactBtn = document.getElementById("quickFactBtn");
const quickFactText = document.getElementById("quickFactText");

const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedbackBox = document.getElementById("feedbackBox");
const feedbackText = document.getElementById("feedbackText");
const correctAnswerText = document.getElementById("correctAnswerText");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreText = document.getElementById("scoreText");

quickFactBtn.addEventListener("click", showQuickFact);
nextQuestionBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartTest);

function showQuickFact() {
  const randomIndex = Math.floor(Math.random() * quickFacts.length);
  quickFactText.textContent = quickFacts[randomIndex];

  quickFactText.classList.remove("pop");
  void quickFactText.offsetWidth;
  quickFactText.classList.add("pop");
}

function loadQuestion() {
  answered = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
  questionText.textContent = currentQuestion.question;

  optionsContainer.innerHTML = "";

  feedbackText.textContent = "Select an answer.";
  correctAnswerText.textContent = "";
  feedbackBox.style.borderColor = "rgba(255, 240, 196, 0.2)";
  feedbackBox.style.background = "rgba(255, 240, 196, 0.1)";

  currentQuestion.options.forEach(function(option) {
    const optionButton = document.createElement("button");

    optionButton.classList.add("option-btn");
    optionButton.textContent = option;

    optionButton.addEventListener("click", function() {
      checkAnswer(optionButton, option, currentQuestion.answer, currentQuestion.explanation);
    });

    optionsContainer.appendChild(optionButton);
  });
}

function checkAnswer(selectedButton, selectedOption, correctAnswer, explanation) {
  if (answered) {
    return;
  }

  answered = true;
  answeredQuestions++;

  const allButtons = document.querySelectorAll(".option-btn");

  allButtons.forEach(function(button) {
    button.classList.add("disabled");

    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    }
  });

  if (selectedOption === correctAnswer) {
    score++;
    selectedButton.classList.add("correct");

    feedbackText.textContent = "Correct! Good memory.";
    feedbackBox.style.borderColor = "rgba(185, 255, 156, 0.75)";
    feedbackBox.style.background = "rgba(185, 255, 156, 0.13)";
  } else {
    selectedButton.classList.add("wrong");
    selectedButton.classList.add("shake");

    feedbackText.textContent = "Wrong answer. Review this detail.";
    feedbackBox.style.borderColor = "rgba(255, 157, 131, 0.75)";
    feedbackBox.style.background = "rgba(255, 157, 131, 0.13)";
  }

  correctAnswerText.textContent = `Correct answer: ${correctAnswer}. ${explanation}`;
  updateScore();
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex >= quizQuestions.length) {
    currentQuestionIndex = 0;
  }

  loadQuestion();
}

function restartTest() {
  currentQuestionIndex = 0;
  score = 0;
  answeredQuestions = 0;
  answered = false;

  updateScore();
  loadQuestion();
}

function updateScore() {
  scoreText.textContent = `${score} / ${answeredQuestions}`;
}

updateScore();
loadQuestion();