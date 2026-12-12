const quizData = [
  {
    question: "1. Уран обертається на боці. Чому?",
    options: [
      "Bro is NOT standing today 💀",
      "Отримав критичний удар від іншої планети",
      "Просто вирішив бути sigma",
      "Не витримав цей світ",
    ],
    correct: 1,
  },
  {
    question: "2. Яка температура на Урані?",
    options: [
      " −224 °C — bro is frozen",
      "+36,6 °C — комфортний режим",
      "Температура вчителя після фрази «дістаємо подвійні аркуші»",
      "0 Kelvin, абсолютний chill",
    ],
    correct: 0,
  },
  {
    question: "3. Що може утворюватися в надрах Урана?",
    options: [
      "Безкоштовний Robux",
      "Сльози Нептуна",
      "Діаманти під величезним тиском",
      "Новий боєць Brawl Stars",
    ],
    correct: 2,
  },
  {
    question: "4. Скільки триває рік на Урані?",
    options: [
      "365.25 днів — math is hard",
      "84 земні роки — bro пропускає всі випускні",
      "exactly 1 день, бо bro lazy",
      "Один урок математики",
    ],
    correct: 1,
  },
  {
    question: "5. Чому Уран блакитний?",
    options: [
      "Став синім після зустрічі з Нептуном",
      "Він побачив рахунок за комуналку",
      "Занадто багато Blue Raspberry",
      "Метан поглинає червоне світло",
    ],
    correct: 3,
  },
  {
    question: "6. Що станеться, якщо людина спробує приземлитися на Уран?",
    options: [
      "Успішно припаркується",
      "Отримає бан за читерство",
      "NASA скаже: «Bro thinks he's him»",
      "Провалиться в атмосферу без твердої поверхні",
    ],
    correct: 3,
  },
  {
    question: "7. Який найбільший мінус життя на Урані?",
    options: [
      "Немає Wi-Fi",
      "Температура, від якої навіть холодильник скаже «досить»",
      "42 роки без нормального літа",
      "Усе перелічене, GG",
    ],
    correct: 3,
  },
  {
    question: "8. Скільки триває доба на Урані?",
    options: [
      "Приблизно 17 годин, wow, bro is fast",
      "3 хвилини після фрази «ще 5 хвилин полежу»",
      "Час там не існує, NPC moment",
      "24 години, як у нормісів",
    ],
    correct: 0,
  },
  {
    question: "9. Що було б, якби Уран зіткнувся із Землею?",
    options: [
      "Уран отримає 15 років позбавлення Сонця за ст 115 КК Планетарії",
      "Найбільший uninstall ⚰️ в історії людства",
      "Земля отримала б новий скін",
      "NASA написало б «My bad»",
    ],
    correct: 1,
  },
  {
    question: "10. Який життєвий девіз Урана?",
    options: [
      "Stay hydrated",
      "Never give up",
      "Лежу, обертаюся, нікого не чіпаю",
      "If life gives you methane, become a planet 💀",
    ],
    correct: 2,
  },
];

const quizContainer = document.getElementById("quiz-container");
const submitBtn = document.getElementById("submit-btn");
const resultBox = document.getElementById("quiz-result");

// Функція для показу прихованої картинки
function showImage() {
  document.getElementById("anime").style.display = "block";
}

// Вивід запитань та варіантів відповідей на сторінку
function buildQuiz() {
  quizData.forEach((item, index) => {
    const questionBlock = document.createElement("div");
    questionBlock.classList.add("quiz-question");

    let optionsHTML = "";
    item.options.forEach((option, optIndex) => {
      optionsHTML += `
                <label class="quiz-option">
                    <input type="radio" name="question${index}" value="${optIndex}">
                    <span>${option}</span>
                </label>
            `;
    });

    questionBlock.innerHTML = `
            <h3>${item.question}</h3>
            <div class="quiz-options">${optionsHTML}</div>
        `;
    quizContainer.appendChild(questionBlock);
  });
}

// Перевірка відповідей та підрахунок результату
submitBtn.addEventListener("click", () => {
  let score = 0;

  quizData.forEach((item, index) => {
    const selected = document.querySelector(
      `input[name="question${index}"]:checked`,
    );
    const optionsLabels = document.querySelectorAll(
      `input[name="question${index}"]`,
    );

    // Скидаємо попередні підсвічування
    optionsLabels.forEach((input) => {
      input.parentElement.classList.remove("correct-answer", "wrong-answer");
    });

    if (selected) {
      const userAnswer = parseInt(selected.value);
      if (userAnswer === item.correct) {
        score++;
        selected.parentElement.classList.add("correct-answer");
      } else {
        selected.parentElement.classList.add("wrong-answer");
        // Підсвічуємо правильну відповідь зеленим
        optionsLabels[item.correct].parentElement.classList.add(
          "correct-answer",
        );
      }
    } else {
      // Якщо відповідь не обрано, показуємо правильну
      optionsLabels[item.correct].parentElement.classList.add("correct-answer");
    }
  });

  if (score == 0) {
    resultBox.className = "";
    resultBox.classList.add("result-bg", "bg-horror");
    resultBox.innerHTML = ``;
  } else if (score === quizData.length) {
    resultBox.className = "";
    resultBox.classList.add("result-bg", "bg-credit");
    resultBox.innerHTML = ``;
  } else {
    resultBox.className = "";
    resultBox.classList.add("quiz-result");
    resultBox.innerHTML = `Ваш результат: <strong>${score} з ${quizData.length}</strong> правильних відповідей!`;
  }
  resultBox.style.display = "block";
});

buildQuiz();
