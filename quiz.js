const questions = [
  {
    question: "Against which nation did Luis Suárez get sent off for stopping the ball on the line with his hand in the WC?",
    options: ["Spain", "Ghana", "Brazil", "France"],
    answer: "Ghana"
  },
  {
    question: "Who won the first ever worrld cup",
    options: ["Uruguay", "Brazil", "Argentina", "England"],
    answer: "Uruguay"
  },
  {
    question: "How many Champions League titles has Messi won?",
    options: ["4", "2", "3", "1"],
    answer: "3"
  },
  {
    question: "Which year did Chelsea win their first Champions League?",
    options: ["2010", "2008", "2012", "2015"],
    answer: "2012"
  },
  {
    question: "How many Ballon d'Or awards has Ronaldo won?",
    options: ["4", "6", "5", "7"],
    answer: "5"
  },
  {
    question: "Which club did Messi join after leaving Barcelona?",
    options: ["Chelsea", "PSG", "Man City", "Juventus"],
    answer: "PSG"
  },
  {
    question: "Who was the top scorer at the 2022 World Cup?",
    options: ["Ronaldo", "Messi", "Mbappe", "Neymar"],
    answer: "Mbappe"
  },
  {
    question: "How many Premier League titles has Chelsea won?",
    options: ["4", "6", "5", "3"],
    answer: "6"
  },
  {
    question: "Which country did Argentina lbeat to win the 2021 Copa America?",
    options: ["Brazil", "Uruguay", "Cuba", "Chile"],
    answer: "Brazil"
  },
  {
    question: "Which club did Ronaldo join after leaving Manchester United in 2022?",
    options: ["PSG", "Al Nassr", "Real Madrid", "Juventus"],
    answer: "Al Nassr"
  },
  {
    question: "How many World Cup goals has Ronaldo scored in his career?",
    options: ["5", "8", "3", "7"],
    answer: "8"
  },
  {
    question: "Which year did Messi win his first Ballon d'Or?",
    options: ["2008", "2010", "2009", "2011"],
    answer: "2009"
  },
  {
    question: "Who was Chelsea's top scorer in the 2022/23 season?",
    options: ["Havertz", "Mount", "Sterling", "Mudryk"],
    answer: "Havertz"
  },
  {
    question: "How many World Cups has Ronaldo participated in?",
    options: ["3", "4", "5", "6"],
    answer: "5"
  },
  {
    question: "Which country hosted the 2018 FIFA World Cup?",
    options: ["Qatar", "Brazil", "Russia", "Germany"],
    answer: "Russia"
  },
  {
    question: "How many Ballon d'Or awards has Messi won?",
    options: ["6", "7", "8", "5"],
    answer: "8"
  },
  {
    question: "Which club did Ronaldo start his professional career at?",
    options: ["Sporting CP", "Benfica", "Porto", "Braga"],
    answer: "Sporting CP"
  },
  {
    question: "Which year did Chelsea win the FIFA Club World Cup?",
    options: ["2020", "2025", "2022", "2019"],
    answer: "2025"
  },
  {
    question: "Which country knocked out Messi's Argentina in the 2018 World Cup?",
    options: ["Germany", "France", "Brazil", "Croatia"],
    answer: "France"
  },
  {
    question: "Which palyer hasn't won a Puskas?",
    options: ["Ronaldo", "Messi", "Giroud", "Garnacho"],
    answer: "Messi"
  }
];
const questionText = document.getElementById("questionText");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");
const scoreText = document.getElementById("scoreText");
const highscoreText = document.getElementById("HighscoreText");
const timerText = document.getElementById("timeText");

let score = 0;
let currentIndex = 0;
let timeLeft = 10;
let timer;
let highscore= localStorage.getItem("highscore") || 0;

highscoreText.textContent = `Highscore : ${highscore}`;

function loadQuestion() {

  const current = questions[currentIndex];

  questionText.textContent = current.question;

  option1.textContent = current.options[0];
  option2.textContent = current.options[1];
  option3.textContent = current.options[2];
  option4.textContent = current.options[3];

  clearInterval(timer);
  timeLeft = 10;
  startTimer();
}

function startTimer() {
  timerText.textContent = `Time Left: ${timeLeft}`;

  timer = setInterval(function() {
    timeLeft--;
    timerText.textContent = `Time Left: ${timeLeft}`;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}
function checkAnswer(selectedOption, clickedBtn) {
  const current = questions[currentIndex];

  
  clearInterval(timer);

  
  const allOptions = [option1, option2, option3, option4];
  allOptions.forEach(btn => {
    if (btn.textContent === current.answer) {
      btn.style.backgroundColor = "green";
      btn.style.color = "white";
    }
  });


  if (selectedOption !== current.answer) {
    clickedBtn.style.backgroundColor = "red";
    clickedBtn.style.color = "white";
  } else {
    score++;
    scoreText.textContent = `Score: ${score}`;
  }

  
  setTimeout(function() {
   
    allOptions.forEach(btn => {
      btn.style.backgroundColor = "";
      btn.style.color = "";
    });
    nextQuestion();
  }, 1000);
}
function nextQuestion() {
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    endGame();
  }
}
function endGame() {

  if (score > highscore) {
    highscore = score;
    localStorage.setItem("highscore", highscore);
  }

 
  questionText.textContent = `Game Over! You scored ${score}/${questions.length}!`;
  option1.style.display = "none";
  option2.style.display = "none";
  option3.style.display = "none";
  option4.style.display = "none";
  timerText.textContent = "";
  highscoreText.textContent = `Highscore: ${highscore}`;
}

option1.addEventListener("click", function() { checkAnswer(option1.textContent, option1); });
option2.addEventListener("click", function() { checkAnswer(option2.textContent, option2); });
option3.addEventListener("click", function() { checkAnswer(option3.textContent, option3); });
option4.addEventListener("click", function() { checkAnswer(option4.textContent, option4); });

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

shuffleArray(questions);
loadQuestion();