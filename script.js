const SIZE = 13;

const WORDS = [
  {
    id: "geleia-a",
    answer: "GELEIA",
    row: 0,
    col: 1,
    direction: "across",
    clue: "Doce macio que pode brilhar no pote."
  },
  {
    id: "bala-a",
    answer: "BALA",
    row: 3,
    col: 6,
    direction: "across",
    clue: "Docinho pequeno e embrulhado."
  },
  {
    id: "cristal-a",
    answer: "CRISTAL",
    row: 6,
    col: 0,
    direction: "across",
    clue: "Pedra transparente que parece açúcar congelado."
  },
  {
    id: "chocolate-a",
    answer: "CHOCOLATE",
    row: 8,
    col: 4,
    direction: "across",
    clue: "Sabor clássico que combina com tudo."
  },
  {
    id: "colorido-a",
    answer: "COLORIDO",
    row: 11,
    col: 3,
    direction: "across",
    clue: "Cheio de cores vivas."
  },
  {
    id: "glitter-d",
    answer: "GLITTER",
    row: 0,
    col: 1,
    direction: "down",
    clue: "Pó cintilante que dá efeito de festa."
  },
  {
    id: "brilho-d",
    answer: "BRILHO",
    row: 3,
    col: 6,
    direction: "down",
    clue: "Luz que faz tudo parecer mágico."
  },
  {
    id: "caramelo-d",
    answer: "CARAMELO",
    row: 3,
    col: 12,
    direction: "down",
    clue: "Cobertura dourada e grudenta."
  },
  {
    id: "festa-d",
    answer: "FESTA",
    row: 4,
    col: 10,
    direction: "down",
    clue: "Quando a grade inteira vira comemoração."
  },
  {
    id: "arcoiris-d",
    answer: "ARCOIRIS",
    row: 5,
    col: 8,
    direction: "down",
    clue: "Faixa de cores que aparece depois da chuva."
  },
  {
    id: "coracao-d",
    answer: "CORACAO",
    row: 6,
    col: 0,
    direction: "down",
    clue: "Símbolo de carinho no painel de vitória."
  },
  {
    id: "doce-d",
    answer: "DOCE",
    row: 9,
    col: 3,
    direction: "down",
    clue: "O tema açucarado inteiro em uma palavra."
  }
];

const board = document.querySelector("#board");
const acrossClues = document.querySelector("#acrossClues");
const downClues = document.querySelector("#downClues");
const acrossBtn = document.querySelector("#acrossBtn");
const downBtn = document.querySelector("#downBtn");
const message = document.querySelector("#message");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const filledCount = document.querySelector("#filledCount");
const totalCount = document.querySelector("#totalCount");
const mistakeCount = document.querySelector("#mistakeCount");
const keyboardRows = document.querySelector("#keyboardRows");
const soundBtn = document.querySelector("#soundBtn");
const canvas = document.querySelector("#confettiCanvas");
const ctx = canvas.getContext("2d");

const state = {
  activeWordId: WORDS[0].id,
  direction: "across",
  activeCell: null,
  mistakes: 0,
  completed: false,
  sound: true,
  particles: []
};

const grid = Array.from({ length: SIZE }, () =>
  Array.from({ length: SIZE }, () => ({ answer: "", words: [], input: null, element: null }))
);

const starts = new Map();

function buildGridData() {
  WORDS.forEach((word) => {
    const delta = word.direction === "across" ? [0, 1] : [1, 0];
    [...word.answer].forEach((letter, index) => {
      const row = word.row + delta[0] * index;
      const col = word.col + delta[1] * index;
      const cell = grid[row][col];

      if (cell.answer && cell.answer !== letter) {
        throw new Error(`Conflito na grade: ${word.id}`);
      }

      cell.answer = letter;
      cell.words.push(word.id);
    });
  });

  let number = 1;
  [...WORDS]
    .sort((a, b) => a.row - b.row || a.col - b.col || a.direction.localeCompare(b.direction))
    .forEach((word) => {
      const key = `${word.row}-${word.col}`;
      if (!starts.has(key)) {
        starts.set(key, number);
        number += 1;
      }
      word.number = starts.get(key);
    });
}

function renderBoard() {
  board.innerHTML = "";

  for (let row = 0; row < SIZE; row += 1) {
    for (let col = 0; col < SIZE; col += 1) {
      const data = grid[row][col];
      const cell = document.createElement("div");
      cell.className = data.answer ? "cell playable" : "cell block";
      cell.dataset.row = row;
      cell.dataset.col = col;

      if (data.answer) {
        const number = starts.get(`${row}-${col}`);
        const input = document.createElement("input");
        input.inputMode = "text";
        input.maxLength = 1;
        input.autocomplete = "off";
        input.ariaLabel = `Linha ${row + 1}, coluna ${col + 1}`;

        if (number) {
          const tag = document.createElement("span");
          tag.className = "number";
          tag.textContent = number;
          cell.append(tag);
        }

        input.addEventListener("focus", () => selectCell(row, col));
        input.addEventListener("click", () => selectCell(row, col, true));
        input.addEventListener("input", (event) => handleInput(event, row, col));
        input.addEventListener("keydown", (event) => handleKeydown(event, row, col));

        data.input = input;
        data.element = cell;
        cell.append(input);
      }

      board.append(cell);
    }
  }
}

function renderClues() {
  acrossClues.innerHTML = "";
  downClues.innerHTML = "";

  WORDS.forEach((word) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.wordId = word.id;
    button.innerHTML = `<strong>${word.number}.</strong> ${word.clue}`;
    button.addEventListener("click", () => selectWord(word.id));
    item.append(button);

    if (word.direction === "across") {
      acrossClues.append(item);
    } else {
      downClues.append(item);
    }
  });
}

function renderKeyboard() {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  keyboardRows.innerHTML = "";

  rows.forEach((letters, index) => {
    const row = document.createElement("div");
    row.className = "key-row";

    if (index === 2) {
      row.append(makeKey("⌫", "wide", () => virtualBackspace()));
    }

    [...letters].forEach((letter) => row.append(makeKey(letter, "", () => virtualType(letter))));

    if (index === 2) {
      row.append(makeKey("✓", "wide", () => checkPuzzle()));
    }

    keyboardRows.append(row);
  });
}

function makeKey(label, className, action) {
  const key = document.createElement("button");
  key.type = "button";
  key.className = `key ${className}`.trim();
  key.textContent = label;
  key.addEventListener("click", action);
  return key;
}

function selectCell(row, col, toggleDirection = false) {
  const cell = grid[row][col];
  if (!cell.answer) return;

  const candidates = cell.words.map((id) => WORDS.find((word) => word.id === id));
  if (toggleDirection && candidates.length > 1) {
    state.direction = state.direction === "across" ? "down" : "across";
  }

  const preferred = candidates.find((word) => word.direction === state.direction) || candidates[0];
  selectWord(preferred.id, row, col);
}

function selectWord(wordId, focusRow, focusCol) {
  const word = WORDS.find((item) => item.id === wordId);
  state.activeWordId = word.id;
  state.direction = word.direction;
  state.activeCell = {
    row: focusRow ?? word.row,
    col: focusCol ?? word.col
  };

  updateDirectionButtons();
  paintActiveState();
  focusActiveCell();
  playTone(380, 0.04, "sine");
}

function updateDirectionButtons() {
  acrossBtn.classList.toggle("active", state.direction === "across");
  downBtn.classList.toggle("active", state.direction === "down");
}

function paintActiveState() {
  document.querySelectorAll(".cell").forEach((cell) => {
    cell.classList.remove("active", "in-word");
  });
  document.querySelectorAll(".clue-list button").forEach((button) => {
    button.classList.toggle("active", button.dataset.wordId === state.activeWordId);
  });

  const word = getActiveWord();
  getWordCells(word).forEach(({ row, col }) => grid[row][col].element.classList.add("in-word"));

  if (state.activeCell) {
    grid[state.activeCell.row][state.activeCell.col].element.classList.add("active");
  }
}

function focusActiveCell() {
  if (!state.activeCell) return;
  const input = grid[state.activeCell.row][state.activeCell.col].input;
  input.focus({ preventScroll: true });
  input.select();
}

function handleInput(event, row, col) {
  const value = normalizeLetter(event.target.value);
  event.target.value = value;

  if (!value) {
    updateStats();
    return;
  }

  grid[row][col].element.classList.remove("wrong");
  state.activeCell = { row, col };
  playTone(610, 0.035, "triangle");
  moveToNextCell();
  updateStats();
}

function handleKeydown(event, row, col) {
  const arrows = {
    ArrowRight: [0, 1, "across"],
    ArrowLeft: [0, -1, "across"],
    ArrowDown: [1, 0, "down"],
    ArrowUp: [-1, 0, "down"]
  };

  if (event.key === "Backspace" && !grid[row][col].input.value) {
    event.preventDefault();
    moveToPreviousCell();
    clearActiveInput();
    updateStats();
    return;
  }

  if (event.key in arrows) {
    event.preventDefault();
    const [dr, dc, direction] = arrows[event.key];
    state.direction = direction;
    moveToCell(row + dr, col + dc);
  }

  if (event.key === "Enter") {
    event.preventDefault();
    checkPuzzle();
  }
}

function moveToCell(row, col) {
  while (row >= 0 && col >= 0 && row < SIZE && col < SIZE) {
    if (grid[row][col].answer) {
      selectCell(row, col);
      return;
    }
    row += state.direction === "down" ? Math.sign(row - (state.activeCell?.row ?? row)) || 1 : 0;
    col += state.direction === "across" ? Math.sign(col - (state.activeCell?.col ?? col)) || 1 : 0;
  }
}

function moveToNextCell() {
  const word = getActiveWord();
  const cells = getWordCells(word);
  const index = cells.findIndex(({ row, col }) => row === state.activeCell.row && col === state.activeCell.col);
  const next = cells[index + 1];

  if (next) {
    state.activeCell = next;
    paintActiveState();
    focusActiveCell();
  } else {
    updateStats();
    if (isWordSolved(word)) {
      celebrateWord(word);
    }
  }
}

function moveToPreviousCell() {
  const word = getActiveWord();
  const cells = getWordCells(word);
  const index = cells.findIndex(({ row, col }) => row === state.activeCell.row && col === state.activeCell.col);
  const previous = cells[index - 1];

  if (previous) {
    state.activeCell = previous;
    paintActiveState();
    focusActiveCell();
  }
}

function clearActiveInput() {
  if (!state.activeCell) return;
  grid[state.activeCell.row][state.activeCell.col].input.value = "";
}

function virtualType(letter) {
  if (!state.activeCell) selectWord(state.activeWordId);
  const input = grid[state.activeCell.row][state.activeCell.col].input;
  input.value = letter;
  handleInput({ target: input }, state.activeCell.row, state.activeCell.col);
}

function virtualBackspace() {
  if (!state.activeCell) return;
  const input = grid[state.activeCell.row][state.activeCell.col].input;

  if (input.value) {
    input.value = "";
  } else {
    moveToPreviousCell();
    clearActiveInput();
  }

  updateStats();
}

function getActiveWord() {
  return WORDS.find((word) => word.id === state.activeWordId);
}

function getWordCells(word) {
  const delta = word.direction === "across" ? [0, 1] : [1, 0];
  return [...word.answer].map((_, index) => ({
    row: word.row + delta[0] * index,
    col: word.col + delta[1] * index
  }));
}

function normalizeLetter(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z]/g, "")
    .slice(-1)
    .toUpperCase();
}

function updateStats() {
  const playable = grid.flat().filter((cell) => cell.answer);
  const filled = playable.filter((cell) => cell.input.value).length;
  const correct = playable.filter((cell) => cell.input.value === cell.answer).length;
  const percent = Math.round((correct / playable.length) * 100);

  filledCount.textContent = filled;
  totalCount.textContent = playable.length;
  progressText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;

  WORDS.forEach((word) => {
    const button = document.querySelector(`[data-word-id="${word.id}"]`);
    button.classList.toggle("solved", isWordSolved(word));
  });

  if (correct === playable.length && !state.completed) {
    state.completed = true;
    message.textContent = "Vitória doce! A grade está completa.";
    burstConfetti();
    playWin();
  } else if (correct !== playable.length) {
    state.completed = false;
  }
}

function checkPuzzle() {
  let wrong = 0;

  grid.flat().forEach((cell) => {
    if (!cell.answer) return;
    cell.element.classList.remove("correct", "wrong");

    if (!cell.input.value) return;

    if (cell.input.value === cell.answer) {
      cell.element.classList.add("correct");
    } else {
      cell.element.classList.add("wrong");
      wrong += 1;
    }
  });

  state.mistakes += wrong;
  mistakeCount.textContent = state.mistakes;

  if (wrong) {
    message.textContent = `${wrong} letra${wrong > 1 ? "s" : ""} precisa${wrong > 1 ? "m" : ""} de outro toque de açúcar.`;
    playTone(150, 0.12, "sawtooth", 0.035);
  } else {
    message.textContent = "Tudo que foi preenchido está brilhando certo.";
    playTone(760, 0.12, "triangle");
  }

  updateStats();
}

function giveHint() {
  const word = getActiveWord();
  const emptyOrWrong = getWordCells(word).find(({ row, col }, index) => {
    const cell = grid[row][col];
    return cell.input.value !== word.answer[index];
  });

  if (!emptyOrWrong) {
    message.textContent = "Essa palavra já está perfeita.";
    return;
  }

  const index = getWordCells(word).findIndex(
    ({ row, col }) => row === emptyOrWrong.row && col === emptyOrWrong.col
  );
  const cell = grid[emptyOrWrong.row][emptyOrWrong.col];
  cell.input.value = word.answer[index];
  cell.element.classList.add("correct");
  state.activeCell = emptyOrWrong;
  paintActiveState();
  updateStats();
  if (!state.completed) {
    message.textContent = "Uma letra brilhante apareceu na grade.";
  }
  sparkleAtCell(cell.element);
  playTone(880, 0.08, "sine");
}

function revealWord() {
  const word = getActiveWord();
  getWordCells(word).forEach(({ row, col }, index) => {
    grid[row][col].input.value = word.answer[index];
    grid[row][col].element.classList.add("correct");
  });
  updateStats();
  if (!state.completed) {
    message.textContent = `Palavra ${word.number} revelada.`;
  }
  burstConfetti(38);
}

function resetPuzzle() {
  grid.flat().forEach((cell) => {
    if (!cell.answer) return;
    cell.input.value = "";
    cell.element.classList.remove("correct", "wrong");
  });
  state.mistakes = 0;
  state.completed = false;
  mistakeCount.textContent = "0";
  message.textContent = "Grade reiniciada. Hora de recomeçar com brilho.";
  selectWord(WORDS[0].id);
  updateStats();
}

function isWordSolved(word) {
  return getWordCells(word).every(({ row, col }, index) => grid[row][col].input.value === word.answer[index]);
}

function celebrateWord(word) {
  getWordCells(word).forEach(({ row, col }) => sparkleAtCell(grid[row][col].element));
  message.textContent = `Palavra ${word.number} completa!`;
  playTone(900, 0.08, "triangle");
}

function sparkleAtCell(element) {
  const rect = element.getBoundingClientRect();
  addParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
}

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function addParticles(x, y, amount = 80) {
  const colors = ["#ff4fa3", "#ffe66d", "#64e3a2", "#56d4ff", "#9c6bff", "#ffffff"];
  for (let index = 0; index < amount; index += 1) {
    state.particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * -7 - 2,
      gravity: 0.18 + Math.random() * 0.12,
      life: 60 + Math.random() * 35,
      size: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      spin: Math.random() * Math.PI
    });
  }
}

function burstConfetti(amount = 110) {
  addParticles(window.innerWidth / 2, window.innerHeight * 0.3, amount);
}

function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  state.particles = state.particles.filter((particle) => particle.life > 0);

  state.particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.gravity;
    particle.life -= 1;
    particle.spin += 0.16;

    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.spin);
    ctx.fillStyle = particle.color;
    ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.65);
    ctx.restore();
  });

  requestAnimationFrame(animateParticles);
}

let audioContext;

function playTone(frequency, duration, type = "sine", volume = 0.06) {
  if (!state.sound) return;

  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.value = volume;
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function playWin() {
  [523, 659, 784, 1046].forEach((frequency, index) => {
    setTimeout(() => playTone(frequency, 0.12, "triangle", 0.05), index * 90);
  });
}

acrossBtn.addEventListener("click", () => {
  state.direction = "across";
  selectCell(state.activeCell?.row ?? 0, state.activeCell?.col ?? 1);
});

downBtn.addEventListener("click", () => {
  state.direction = "down";
  selectCell(state.activeCell?.row ?? 0, state.activeCell?.col ?? 1);
});

document.querySelector("#checkBtn").addEventListener("click", checkPuzzle);
document.querySelector("#hintBtn").addEventListener("click", giveHint);
document.querySelector("#revealBtn").addEventListener("click", revealWord);
document.querySelector("#resetBtn").addEventListener("click", resetPuzzle);

soundBtn.addEventListener("click", () => {
  state.sound = !state.sound;
  soundBtn.setAttribute("aria-pressed", String(state.sound));
  soundBtn.title = state.sound ? "Som ligado" : "Som desligado";
  soundBtn.textContent = state.sound ? "♪" : "×";
});

window.addEventListener("resize", resizeCanvas);

buildGridData();
renderBoard();
renderClues();
renderKeyboard();
resizeCanvas();
animateParticles();
selectWord(WORDS[0].id);
updateStats();
