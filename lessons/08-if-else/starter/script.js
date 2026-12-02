// Урок 08: if / else — угадай ноту

const notes = ["до", "ре", "ми", "фа", "соль", "ля", "си"]; // список, разбор на уроке 11

// Случайная нота при старте
let secretNote = notes[Math.floor(Math.random() * notes.length)];
let attempts = 0;

const guessInput = document.getElementById("guess");
const resultEl = document.getElementById("result");
const attemptsEl = document.getElementById("attempts");
const chekbtn = document.getElementById("check-btn");
const nwbtn = document.getElementById("new-btn")

function pickNewNote() {
  // новая secretNote из notes (та же формула, что выше)
  // attempts = 0 и обновить attemptsEl (textContent)
  // очистить guessInput (value = "")
  // сообщение в resultEl (textContent), className = "result"
}

chekbtn.addEventListener("click", function () {
  let guess = guessInput.value.trim(); // Очищаем значение input и удаляем пробелы

  if (guess === "") {
    // resultEl: текст и className "result bad" (стиль из style.css)
    resultEl.textContent='ну ты и валенок'
    return;
  }
  attempts += 1
  // attempts + 1, записать в attemptsEl Увеличиваем количество попыток на 1
  //  и обновляем attemptsEl (textContent)
  // Главное условие урока
  if (guess === secretNote) {
    // Угадали, выводим сообщение в resultEl (textContent), className = "result ok"
    // resultEl: угадали, className "result ok"
    resultEl.textContent='ты просто боооооос ты просто начальник, ты гений но потратил '+attempts + ' пупка'
  } else {
    resultEl.textContent='жалко тебя, потрачено: ' + attempts+ ' попытко'
    // Не угадали, выводим сообщение в resultEl (textContent), className = "result bad"
    // resultEl: мимо, className "result bad"
  }
});

document.getElementById("new-btn").addEventListener("click", pickNewNote);
