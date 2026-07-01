const SIZE = 13;
const SAVE_KEY = "candyLetrasCampaignV2";

// As pistas devem definir a resposta sem mencionar tela, fase, pontuação ou UI.
const LEVELS = [
  {
    id: "vila-acucar",
    world: "Vila do Açúcar",
    title: "Doces Perdidos",
    mission: "Acenda a praça da Vila do Açúcar.",
    intro: "Luma encontrou a fonte apagada. As primeiras palavras doces precisam voltar para a praça.",
    win: "A praça voltou a cintilar e os confeitos começaram a dançar no céu.",
    item: "Fonte de Açúcar",
    timeLimit: 0,
    words: [
      ["colorido-d", "COLORIDO", 2, 6, "down", "Cheio de cores vivas."],
      ["geleia-a", "GELEIA", 4, 4, "across", "Conserva doce feita com frutas cozidas."],
      ["brilho-a", "BRILHO", 7, 4, "across", "Luz ou reflexo que se destaca aos olhos."],
      ["festa-d", "FESTA", 0, 9, "down", "Comemoração com convidados, música ou bolo."],
      ["coracao-d", "CORACAO", 6, 9, "down", "Órgão que bate no peito e também simboliza amor."],
      ["confete-a", "CONFETE", 0, 6, "across", "Pedacinhos coloridos jogados no ar."],
      ["sorriso-a", "SORRISO", 12, 3, "across", "Expressão feliz formada com a boca."],
      ["bala-d", "BALA", 7, 4, "down", "Doce pequeno, geralmente embrulhado individualmente."],
      ["doce-a", "DOCE", 2, 4, "across", "Alimento ou sabor com bastante açúcar."]
    ],
    specials: [
      [0, 6, "shine"],
      [7, 4, "bomb"],
      [6, 9, "rainbow"]
    ]
  },
  {
    id: "floresta-gelatina",
    world: "Floresta de Gelatina",
    title: "Folhas Tremelicantes",
    mission: "Liberte as trilhas presas na gelatina.",
    intro: "A floresta balança como sobremesa. Algumas letras congelaram até você abrir caminho.",
    win: "As árvores de gelatina abriram uma passagem perfumada.",
    item: "Folha de Gelatina",
    timeLimit: 0,
    words: [
      ["biscoito-d", "BISCOITO", 2, 6, "down", "Massa assada, geralmente pequena e crocante."],
      ["magia-a", "MAGIA", 7, 3, "across", "Poder fantástico usado em histórias e contos."],
      ["limao-d", "LIMAO", 5, 3, "down", "Fruta azedinha e perfumada."],
      ["gelatina-a", "GELATINA", 3, 1, "across", "Doce que balança sem cair."],
      ["flor-a", "FLOR", 9, 1, "across", "Parte colorida de uma planta, muitas vezes perfumada."],
      ["fada-d", "FADA", 2, 8, "down", "Personagem mágica com asas em muitos contos."],
      ["mel-d", "MEL", 2, 2, "down", "Alimento doce produzido pelas abelhas."],
      ["aroma-a", "AROMA", 5, 8, "across", "Cheiro agradável percebido pelo olfato."],
      ["nuvem-d", "NUVEM", 1, 11, "down", "Massa de gotículas suspensa no céu."]
    ],
    specials: [
      [3, 1, "shine"],
      [7, 3, "bomb"],
      [3, 5, "ice", 7],
      [5, 10, "rainbow"]
    ]
  },
  {
    id: "montanha-chocolate",
    world: "Montanha de Chocolate",
    title: "Vulcão Cremoso",
    mission: "Quebre o caramelo e desperte o vulcão.",
    intro: "A montanha esconde letras em cascas de chocolate. Combos fortes derretem os bloqueios.",
    win: "O vulcão soltou uma calda brilhante e revelou o caminho dourado.",
    item: "Cristal de Cacau",
    timeLimit: 0,
    words: [
      ["cobertura-d", "COBERTURA", 2, 6, "down", "Camada colocada por cima de um bolo ou sobremesa."],
      ["creme-a", "CREME", 6, 5, "across", "Mistura macia usada como recheio ou sobremesa."],
      ["chocolate-a", "CHOCOLATE", 3, 4, "across", "Doce feito a partir do cacau."],
      ["trufa-a", "TRUFA", 8, 4, "across", "Bombom rico e cremoso."],
      ["vulcao-a", "VULCAO", 10, 2, "across", "Abertura na Terra por onde podem sair lava e gases."],
      ["cacau-d", "CACAU", 1, 4, "down", "Semente que vira chocolate."],
      ["casca-a", "CASCA", 1, 1, "across", "Camada externa que protege frutas, ovos ou árvores."],
      ["ouro-d", "OURO", 0, 8, "down", "Metal precioso e brilhante."],
      ["pedra-d", "PEDRA", 2, 12, "down", "Fragmento sólido de rocha."],
      ["brownie-a", "BROWNIE", 0, 6, "across", "Quadradinho macio de chocolate."]
    ],
    specials: [
      [3, 4, "shine"],
      [6, 7, "bomb"],
      [3, 8, "caramel", 12],
      [8, 6, "ice", 16]
    ]
  },
  {
    id: "lagoa-arcoiris",
    world: "Lagoa Arco-íris",
    title: "Ponte de Luz",
    mission: "Complete a ponte antes que as cores se apaguem.",
    intro: "A lagoa reflete palavras coloridas. Aqui, o tempo também quer brincar.",
    win: "A ponte arco-íris acendeu do começo ao fim.",
    item: "Gota Arco-íris",
    timeLimit: 240,
    words: [
      ["glitter-a", "GLITTER", 6, 3, "across", "Pó cintilante que dá efeito de festa."],
      ["arcoiris-d", "ARCOIRIS", 1, 9, "down", "Faixa de cores que aparece depois da chuva."],
      ["luar-a", "LUAR", 2, 6, "across", "Luz suave da noite."],
      ["azul-d", "AZUL", 3, 4, "down", "Cor do céu limpo."],
      ["estrela-d", "ESTRELA", 4, 6, "down", "Ponto brilhante no céu."],
      ["ponte-a", "PONTE", 8, 2, "across", "Construção usada para atravessar rios, ruas ou vãos."],
      ["gota-a", "GOTA", 10, 3, "across", "Pequena porção arredondada de líquido."],
      ["rosa-a", "ROSA", 3, 1, "across", "Flor conhecida pelas pétalas perfumadas e espinhos."],
      ["branco-d", "BRANCO", 2, 1, "down", "Cor associada à neve, ao leite e ao papel sem tinta."]
    ],
    specials: [
      [1, 9, "rainbow"],
      [6, 3, "shine"],
      [8, 2, "bomb"],
      [4, 6, "ice", 10]
    ]
  },
  {
    id: "castelo-caramelo",
    world: "Castelo do Caramelo",
    title: "Portão Real",
    mission: "Abra o portão e encontre a coroa perdida.",
    intro: "O castelo fechou suas torres com caramelo. Só palavras certeiras viram chave.",
    win: "O portão se abriu e a coroa voltou para a torre mais alta.",
    item: "Coroa de Caramelo",
    timeLimit: 0,
    words: [
      ["portao-a", "PORTAO", 6, 3, "across", "Porta grande usada em muros, garagens ou entradas."],
      ["chave-d", "CHAVE", 4, 7, "down", "Objeto que abre fechaduras."],
      ["rainha-d", "RAINHA", 6, 5, "down", "Mulher que governa um reino ou é casada com um rei."],
      ["coroa-a", "COROA", 11, 1, "across", "Adorno usado na cabeça por reis e rainhas."],
      ["mapa-d", "MAPA", 4, 3, "down", "Desenho que mostra caminhos."],
      ["doce-a", "DOCE", 4, 5, "across", "Sabor oposto ao amargo, comum em sobremesas."],
      ["torre-d", "TORRE", 0, 8, "down", "Construção alta e estreita, comum em castelos."],
      ["reino-d", "REINO", 0, 6, "down", "Território governado por rei ou rainha."],
      ["caramelo-a", "CARAMELO", 1, 1, "across", "Doce dourado feito com açúcar aquecido."],
      ["castelo-d", "CASTELO", 1, 1, "down", "Grande construção fortificada associada à nobreza."]
    ],
    specials: [
      [1, 1, "shine"],
      [6, 3, "bomb"],
      [6, 8, "caramel", 15],
      [11, 3, "rainbow"]
    ]
  },
  {
    id: "festa-final",
    world: "Festa Final",
    title: "Celebração do Reino",
    mission: "Faça a última festa brilhar antes do sino tocar.",
    intro: "Todas as regiões esperam pela canção final. Cada combo aumenta a música do reino.",
    win: "O Reino Doce inteiro cantou. As palavras mágicas voltaram para casa.",
    item: "Medalha da Vitória",
    timeLimit: 210,
    words: [
      ["celebrar-a", "CELEBRAR", 6, 2, "across", "Festejar uma grande conquista."],
      ["foguete-d", "FOGUETE", 0, 3, "down", "Veículo impulsionado por motores para subir ao espaço."],
      ["cantar-d", "CANTAR", 1, 7, "down", "Fazer música com a voz."],
      ["amizade-d", "AMIZADE", 0, 5, "down", "Relação de afeto e confiança entre pessoas."],
      ["confete-d", "CONFETE", 6, 2, "down", "Pedacinhos coloridos jogados no ar."],
      ["vitoria-d", "VITORIA", 2, 9, "down", "Resultado de quem vence uma disputa ou desafio."],
      ["alegria-a", "ALEGRIA", 12, 0, "across", "Sentimento de felicidade e contentamento."],
      ["dancar-a", "DANCAR", 8, 0, "across", "Mover o corpo no ritmo."],
      ["doce-a", "DOCE", 4, 0, "across", "Alimento ou sabor com açúcar."],
      ["festa-a", "FESTA", 10, 1, "across", "Reunião feita para comemorar algo."]
    ],
    specials: [
      [6, 2, "rainbow"],
      [12, 0, "shine"],
      [8, 3, "bomb"],
      [2, 9, "ice", 14],
      [6, 7, "caramel", 20]
    ]
  }
];

const MAP_POSITIONS = [
  { x: 34, y: 88 },
  { x: 68, y: 74 },
  { x: 36, y: 60 },
  { x: 64, y: 47 },
  { x: 36, y: 34 },
  { x: 70, y: 22 }
];

const board = document.querySelector("#board");
const acrossClues = document.querySelector("#acrossClues");
const downClues = document.querySelector("#downClues");
const acrossBtn = document.querySelector("#acrossBtn");
const downBtn = document.querySelector("#downBtn");
const message = document.querySelector("#message");
const progressText = document.querySelector("#progressText");
const progressTrack = document.querySelector("#progressTrack");
const progressBar = document.querySelector("#progressBar");
const filledCount = document.querySelector("#filledCount");
const totalCount = document.querySelector("#totalCount");
const mistakeCount = document.querySelector("#mistakeCount");
const comboCount = document.querySelector("#comboCount");
const keyboardRows = document.querySelector("#keyboardRows");
const soundBtn = document.querySelector("#soundBtn");
const worldText = document.querySelector("#worldText");
const coinText = document.querySelector("#coinText");
const xpText = document.querySelector("#xpText");
const levelMap = document.querySelector("#levelMap");
const homeWorldText = document.querySelector("#homeWorldText");
const homeLevelText = document.querySelector("#homeLevelText");
const homeStarText = document.querySelector("#homeStarText");
const mapNotice = document.querySelector("#mapNotice");
const storyTitle = document.querySelector("#storyTitle");
const storyText = document.querySelector("#storyText");
const missionText = document.querySelector("#missionText");
const levelBadge = document.querySelector("#levelBadge");
const timerBadge = document.querySelector("#timerBadge");
const scoreText = document.querySelector("#scoreText");
const walletBadge = document.querySelector("#walletBadge");
const starsPreview = document.querySelector("#starsPreview");
const currentClue = document.querySelector("#currentClue");
const objectiveList = document.querySelector("#objectiveList");
const collectionShelf = document.querySelector("#collectionShelf");
const dailyText = document.querySelector("#dailyText");
const resultModal = document.querySelector("#resultModal");
const resultTitle = document.querySelector("#resultTitle");
const resultStars = document.querySelector("#resultStars");
const resultSummary = document.querySelector("#resultSummary");
const resultCard = document.querySelector(".result-card");
const nextLevelBtn = document.querySelector("#nextLevelBtn");
const replayLevelBtn = document.querySelector("#replayLevelBtn");
const closeResultBtn = document.querySelector("#closeResultBtn");
const mapBackBtn = document.querySelector("#mapBackBtn");
const canvas = document.querySelector("#confettiCanvas");
const ctx = canvas.getContext("2d");

let audioContext;
let grid = [];
let starts = new Map();
let timerId = null;
let lastFocusedElement = null;

const save = loadSave();

const state = {
  activeLevelIndex: 0,
  level: null,
  words: [],
  activeWordId: "",
  direction: "across",
  activeCell: null,
  sound: true,
  particles: [],
  session: null
};

function loadSave() {
  const fallback = {
    unlocked: 1,
    coins: 80,
    xp: 0,
    inventory: { hint: 3, bomb: 1, clean: 1, reveal: 1 },
    levelStats: {},
    collection: [],
    daily: { date: "", claimed: false }
  };

  try {
    const parsed = JSON.parse(localStorage.getItem(SAVE_KEY));
    return {
      ...fallback,
      ...parsed,
      inventory: { ...fallback.inventory, ...(parsed?.inventory || {}) },
      levelStats: parsed?.levelStats || {},
      collection: parsed?.collection || [],
      daily: parsed?.daily || fallback.daily
    };
  } catch {
    return fallback;
  }
}

function saveProgress() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

function normalizeWords(rawWords) {
  return rawWords.map(([id, answer, row, col, direction, clue]) => ({
    id,
    answer,
    row,
    col,
    direction,
    clue,
    number: 0
  }));
}

function campaignIndex() {
  return Math.min(Math.max(save.unlocked - 1, 0), LEVELS.length - 1);
}

function prepareMap(levelIndex = campaignIndex()) {
  clearInterval(timerId);
  timerBadge.classList.remove("urgent");
  state.activeLevelIndex = levelIndex;
  state.level = LEVELS[levelIndex];
  state.words = normalizeWords(state.level.words);
  renderCampaign();
  renderCollection();
  updateStory(state.level.intro);
}

function showMapView(levelIndex = state.activeLevelIndex) {
  prepareMap(levelIndex);
  document.body.classList.add("map-view");
  document.body.classList.remove("game-view");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function showGameView() {
  document.body.classList.add("game-view");
  document.body.classList.remove("map-view");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function startSession(levelIndex) {
  showGameView();
  clearInterval(timerId);
  state.activeLevelIndex = levelIndex;
  state.level = LEVELS[levelIndex];
  state.words = normalizeWords(state.level.words);
  state.direction = "across";
  state.session = {
    mistakes: 0,
    assists: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    correctCount: 0,
    completed: false,
    solvedWords: new Set(),
    startTime: Date.now(),
    timeLeft: state.level.timeLimit,
    timedOut: false
  };

  buildGridData();
  renderBoard();
  renderClues();
  renderObjectives();
  renderCampaign();
  renderCollection();
  renderKeyboard();
  updateStory(state.level.intro);
  updateDirectionButtons();
  updateStats();
  updatePowerButtons();
  startTimer();
  selectWord(getWordsByNumber()[0].id);
}

function buildGridData() {
  starts = new Map();
  grid = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({
      answer: "",
      words: [],
      specials: [],
      input: null,
      element: null,
      scored: false,
      bombUsed: false
    }))
  );

  state.words.forEach((word) => {
    const [dr, dc] = word.direction === "across" ? [0, 1] : [1, 0];
    [...word.answer].forEach((letter, index) => {
      const row = word.row + dr * index;
      const col = word.col + dc * index;
      const cell = grid[row][col];

      if (cell.answer && cell.answer !== letter) {
        throw new Error(`Conflito na grade: ${word.id}`);
      }

      cell.answer = letter;
      cell.words.push(word.id);
    });
  });

  state.level.specials.forEach(([row, col, type, unlockAt]) => {
    if (grid[row]?.[col]?.answer) {
      grid[row][col].specials.push({ type, unlockAt: unlockAt || 0 });
    }
  });

  let number = 1;
  [...state.words]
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
      cell.setAttribute("role", "gridcell");

      if (data.answer) {
        data.specials.forEach((special) => cell.classList.add(`special-${special.type}`));
        const number = starts.get(`${row}-${col}`);
        const input = document.createElement("input");
        input.inputMode = "text";
        input.maxLength = 1;
        input.autocomplete = "off";
        input.setAttribute("aria-describedby", "currentClue message");
        input.ariaLabel = cellLabel(row, col);

        if (number) {
          const tag = document.createElement("span");
          tag.className = "number";
          tag.textContent = number;
          cell.append(tag);
        }

        const badge = specialBadge(data.specials);
        if (badge) {
          const specialTag = document.createElement("span");
          specialTag.className = "special-badge";
          specialTag.textContent = badge;
          specialTag.setAttribute("aria-hidden", "true");
          cell.append(specialTag);
        }

        input.addEventListener("focus", () => selectCell(row, col));
        input.addEventListener("click", () => selectCell(row, col, true));
        input.addEventListener("input", (event) => handleInput(event, row, col));
        input.addEventListener("keydown", (event) => handleKeydown(event, row, col));

        data.input = input;
        data.element = cell;
        cell.append(input);
      } else {
        cell.setAttribute("aria-hidden", "true");
      }

      board.append(cell);
    }
  }

  refreshLocks();
}

function specialBadge(specials) {
  const priority = ["caramel", "ice", "bomb", "rainbow", "shine"];
  const found = priority.find((type) => specials.some((special) => special.type === type));
  return {
    caramel: "◆",
    ice: "❄",
    bomb: "✦",
    rainbow: "★",
    shine: "•"
  }[found];
}

function renderClues() {
  acrossClues.innerHTML = "";
  downClues.innerHTML = "";

  getWordsByNumber().forEach((word) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.wordId = word.id;
    button.ariaLabel = `Pista ${word.number}, ${directionLabel(word.direction)}, ${word.answer.length} letras: ${word.clue}`;
    button.innerHTML = `<strong>${word.number}.</strong> ${word.clue} <span>${word.answer.length} letras</span>`;
    button.addEventListener("click", () => selectWord(word.id));
    item.append(button);

    if (word.direction === "across") {
      acrossClues.append(item);
    } else {
      downClues.append(item);
    }
  });
}

function renderObjectives() {
  const goals = [
    `Complete ${state.words.length} palavras`,
    "Ganhe 3 estrelas com poucos erros",
    state.level.timeLimit ? "Vença antes do sino tocar" : "Preserve combos para pontuar mais",
    "Colete o item da fase"
  ];
  objectiveList.innerHTML = goals.map((goal) => `<li>${goal}</li>`).join("");
}

function renderCampaign() {
  const activeStats = save.levelStats[state.level.id];

  worldText.textContent = state.level.world;
  coinText.textContent = save.coins;
  xpText.textContent = save.xp;
  levelBadge.textContent = `Fase ${state.activeLevelIndex + 1}: ${state.level.title}`;
  homeWorldText.textContent = state.level.world;
  homeLevelText.textContent = `Fase ${state.activeLevelIndex + 1}: ${state.level.title}`;
  homeStarText.textContent = `${stars(activeStats?.stars || 0)} ${activeStats?.stars || 0}/3 na fase atual`;
  mapNotice.textContent = `Toque no doce brilhante da fase ${state.activeLevelIndex + 1} para jogar.`;

  levelMap.innerHTML = "";
  LEVELS.forEach((level, index) => {
    const stats = save.levelStats[level.id];
    const earnedStars = stats?.stars || 0;
    const unlocked = index < save.unlocked;
    const completed = earnedStars > 0;
    const next = unlocked && !completed && index === save.unlocked - 1;
    const position = MAP_POSITIONS[index] || { x: 50, y: 50 };
    const button = document.createElement("button");

    button.type = "button";
    button.className = [
      "level-node",
      `node-${index + 1}`,
      unlocked ? "unlocked" : "locked",
      completed ? "completed" : "",
      next ? "next" : "",
      index === state.activeLevelIndex ? "active" : ""
    ]
      .filter(Boolean)
      .join(" ");
    button.style.setProperty("--x-desktop", `${position.x}%`);
    button.style.setProperty("--y-desktop", `${position.y}%`);
    button.setAttribute("aria-disabled", String(!unlocked));
    button.ariaLabel = unlocked
      ? `Fase ${index + 1}: ${level.title}, ${level.world}. ${earnedStars} de 3 estrelas. ${
          completed ? "Concluída." : next ? "Próxima fase." : "Disponível."
        }`
      : `Fase ${index + 1}: ${level.title}, ${level.world}. Bloqueada.`;
    button.setAttribute("aria-current", index === state.activeLevelIndex ? "step" : "false");
    button.innerHTML = `
      <span class="node-number">${index + 1}</span>
      <strong class="node-world">${level.world}</strong>
      <small class="node-title">${level.title}</small>
      <em class="node-stars" aria-hidden="true">${stars(earnedStars)}</em>
      <span class="node-status">${unlocked ? (completed ? "Completa" : next ? "Jogar" : "Aberta") : "Bloqueada"}</span>
    `;
    button.addEventListener("click", () => {
      if (!unlocked) {
        const previousLevel = LEVELS[index - 1]?.world || "a fase anterior";
        const text = `Complete ${previousLevel} para liberar ${level.world}.`;
        mapNotice.textContent = text;
        message.textContent = text;
        return;
      }

      startSession(index);
    });
    levelMap.append(button);
  });

  updateDailyCard();
}

function updateStory(text) {
  storyTitle.textContent = `${state.level.title}`;
  storyText.textContent = text;
  missionText.textContent = state.level.mission;
}

function renderCollection() {
  collectionShelf.innerHTML = "";
  LEVELS.forEach((level, index) => {
    const owned = save.collection.includes(level.item);
    const item = document.createElement("div");
    item.className = `collection-item ${owned ? "owned" : ""}`;
    item.ariaLabel = owned ? `${level.item} coletado` : `${level.item} ainda bloqueado`;
    item.innerHTML = `<span>${owned ? "★" : index + 1}</span><strong>${level.item}</strong>`;
    collectionShelf.append(item);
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
  key.ariaLabel = label === "⌫" ? "Apagar letra" : label === "✓" ? "Conferir resposta" : `Digitar ${label}`;
  key.addEventListener("click", action);
  return key;
}

function selectCell(row, col, toggleDirection = false) {
  const cell = grid[row]?.[col];
  if (!cell?.answer || isLocked(cell)) return;

  const candidates = cell.words.map((id) => state.words.find((word) => word.id === id));
  if (toggleDirection && candidates.length > 1) {
    state.direction = state.direction === "across" ? "down" : "across";
  }

  const preferred = candidates.find((word) => word.direction === state.direction) || candidates[0];
  selectWord(preferred.id, row, col);
}

function selectWord(wordId, focusRow, focusCol) {
  const word = state.words.find((item) => item.id === wordId);
  state.activeWordId = word.id;
  state.direction = word.direction;

  const cells = getWordCells(word).filter(({ row, col }) => !isLocked(grid[row][col]));
  const requestedFocus =
    focusRow === undefined || focusCol === undefined
      ? null
      : cells.find(({ row, col }) => row === focusRow && col === focusCol);
  const focus = requestedFocus || cells.find(({ row, col }) => !grid[row][col].input.value) || cells[0];
  state.activeCell = focus || { row: word.row, col: word.col };

  updateDirectionButtons();
  paintActiveState();
  focusActiveCell();
  currentClue.textContent = `${word.number}. ${directionLabel(word.direction)} (${word.answer.length} letras): ${word.clue}`;
  playTone(380, 0.04, "sine");
}

function updateDirectionButtons() {
  const isAcross = state.direction === "across";
  acrossBtn.classList.toggle("active", isAcross);
  downBtn.classList.toggle("active", !isAcross);
  acrossBtn.setAttribute("aria-selected", String(isAcross));
  downBtn.setAttribute("aria-selected", String(!isAcross));
}

function paintActiveState() {
  document.querySelectorAll(".cell").forEach((cell) => {
    cell.classList.remove("active", "in-word");
  });
  document.querySelectorAll(".clue-list button").forEach((button) => {
    const active = button.dataset.wordId === state.activeWordId;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "true" : "false");
  });

  const word = getActiveWord();
  getWordCells(word).forEach(({ row, col }) => grid[row][col].element?.classList.add("in-word"));

  if (state.activeCell) {
    grid[state.activeCell.row][state.activeCell.col].element?.classList.add("active");
  }
}

function focusActiveCell() {
  if (!state.activeCell) return;
  const cell = grid[state.activeCell.row][state.activeCell.col];
  if (!cell.input || isLocked(cell)) return;
  cell.input.focus({ preventScroll: true });
  cell.input.select();
}

function handleInput(event, row, col) {
  const cell = grid[row][col];
  if (isLocked(cell)) {
    event.target.value = "";
    message.textContent = "Essa letra ainda está presa no doce.";
    return;
  }

  const value = normalizeLetter(event.target.value);
  event.target.value = value;

  if (!value) {
    updateStats();
    return;
  }

  state.activeCell = { row, col };
  cell.element.classList.remove("wrong", "correct");

  if (value === cell.answer) {
    scoreCorrectCell(row, col);
    moveToNextCell();
  } else {
    state.session.combo = 0;
    state.session.mistakes += 1;
    cell.element.classList.add("wrong");
    message.textContent = "Opa, essa letra não encaixou.";
    playTone(150, 0.1, "sawtooth", 0.035);
  }

  updateStats();
}

function scoreCorrectCell(row, col, automatic = false) {
  const cell = grid[row][col];
  if (!cell.input.value) {
    cell.input.value = cell.answer;
  }

  cell.element.classList.remove("wrong");
  cell.element.classList.add("correct");

  if (!cell.scored) {
    cell.scored = true;
    state.session.combo += 1;
    state.session.bestCombo = Math.max(state.session.bestCombo, state.session.combo);
    state.session.score += 10 + state.session.combo * 2 + specialBonus(cell);
    if (automatic) state.session.assists += 0.15;
    triggerSpecial(row, col);
    playTone(610 + state.session.combo * 18, 0.035, "triangle");
  }

  checkSolvedWords(state.activeWordId);
}

function specialBonus(cell) {
  return cell.specials.reduce((total, special) => {
    if (special.type === "shine") return total + 25;
    if (special.type === "rainbow") return total + 35;
    if (special.type === "ice" || special.type === "caramel") return total + 15;
    return total;
  }, 0);
}

function triggerSpecial(row, col) {
  const cell = grid[row][col];

  if (cell.specials.some((special) => special.type === "shine" || special.type === "rainbow")) {
    sparkleAtCell(cell.element, 18);
  }

  if (cell.specials.some((special) => special.type === "bomb") && !cell.bombUsed) {
    cell.bombUsed = true;
    revealAround(row, col, 4);
    message.textContent = "Letra explosiva! Doces vizinhos se abriram.";
  }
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
    moveToCell(row + dr, col + dc, dr, dc);
  }

  if (event.key === "Enter") {
    event.preventDefault();
    checkPuzzle();
  }
}

function moveToCell(row, col, dr, dc) {
  while (row >= 0 && col >= 0 && row < SIZE && col < SIZE) {
    if (grid[row][col].answer && !isLocked(grid[row][col])) {
      selectCell(row, col);
      return;
    }
    row += dr;
    col += dc;
  }
}

function moveToNextCell() {
  const word = getActiveWord();
  const cells = getWordCells(word).filter(({ row, col }) => !isLocked(grid[row][col]));
  const index = cells.findIndex(({ row, col }) => row === state.activeCell.row && col === state.activeCell.col);
  const next = cells.slice(index + 1).find(({ row, col }) => !grid[row][col].input.value);

  if (next) {
    state.activeCell = next;
    paintActiveState();
    focusActiveCell();
  }
}

function moveToPreviousCell() {
  const word = getActiveWord();
  const cells = getWordCells(word).filter(({ row, col }) => !isLocked(grid[row][col]));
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
  const cell = grid[state.activeCell.row][state.activeCell.col];
  if (!isLocked(cell)) {
    cell.input.value = "";
    cell.scored = false;
  }
}

function virtualType(letter) {
  if (!state.activeCell) selectWord(state.activeWordId);
  const cell = grid[state.activeCell.row][state.activeCell.col];
  if (isLocked(cell)) return;
  cell.input.value = letter;
  handleInput({ target: cell.input }, state.activeCell.row, state.activeCell.col);
}

function virtualBackspace() {
  if (!state.activeCell) return;
  const cell = grid[state.activeCell.row][state.activeCell.col];

  if (cell.input.value) {
    cell.input.value = "";
    cell.scored = false;
    cell.element.classList.remove("correct", "wrong");
  } else {
    moveToPreviousCell();
    clearActiveInput();
  }

  updateStats();
}

function getActiveWord() {
  return state.words.find((word) => word.id === state.activeWordId);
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

  state.session.correctCount = correct;
  filledCount.textContent = filled;
  totalCount.textContent = playable.length;
  progressText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(percent));
  progressTrack.setAttribute("aria-valuetext", `${percent}% da fase completa`);
  mistakeCount.textContent = state.session.mistakes;
  comboCount.textContent = state.session.combo;
  scoreText.textContent = `${Math.round(state.session.score)} pontos`;
  starsPreview.textContent = stars(calculateStars());
  starsPreview.ariaLabel = `${calculateStars()} de 3 estrelas previstas`;

  state.words.forEach((word) => {
    const button = document.querySelector(`[data-word-id="${word.id}"]`);
    if (button) button.classList.toggle("solved", isWordSolved(word));
  });

  refreshLocks();

  if (correct === playable.length && !state.session.completed) {
    finishLevel();
  }
}

function checkPuzzle() {
  let wrong = 0;

  grid.flat().forEach((cell) => {
    if (!cell.answer || isLocked(cell)) return;
    cell.element.classList.remove("correct", "wrong");

    if (!cell.input.value) return;

    if (cell.input.value === cell.answer) {
      cell.element.classList.add("correct");
    } else {
      cell.element.classList.add("wrong");
      wrong += 1;
    }
  });

  if (wrong) {
    state.session.mistakes += wrong;
    state.session.combo = 0;
    message.textContent = `${wrong} letra${wrong > 1 ? "s" : ""} precisa${wrong > 1 ? "m" : ""} de outro toque de açúcar.`;
    playTone(150, 0.12, "sawtooth", 0.035);
  } else {
    message.textContent = "Tudo que foi preenchido está brilhando certo.";
    playTone(760, 0.12, "triangle");
  }

  updateStats();
}

function spendPower(type, cost) {
  const inventory = Math.max(0, Number(save.inventory[type]) || 0);

  if (inventory > 0) {
    save.inventory[type] = inventory - 1;
  } else if (save.coins >= cost) {
    save.coins -= cost;
  } else {
    message.textContent = `Você precisa de ${cost} moedas para usar esse poder.`;
    playTone(130, 0.12, "sawtooth", 0.03);
    updatePowerButtons();
    return false;
  }

  state.session.assists += 1;
  saveProgress();
  updatePowerButtons();
  renderCampaign();
  return true;
}

function giveHint() {
  const word = getActiveWord();
  const target = getWordCells(word).find(({ row, col }, index) => {
    const cell = grid[row][col];
    return !isLocked(cell) && cell.input.value !== word.answer[index];
  });

  if (!target) {
    message.textContent = "Essa palavra já está perfeita ou presa.";
    return;
  }

  if (!spendPower("hint", 20)) return;

  const cell = grid[target.row][target.col];
  cell.input.value = cell.answer;
  scoreCorrectCell(target.row, target.col, true);
  state.activeCell = target;
  paintActiveState();
  updateStats();
  message.textContent = "Uma letra brilhante apareceu na grade.";
  sparkleAtCell(cell.element, 16);
  playTone(880, 0.08, "sine");
}

function useBombPower() {
  if (!state.activeCell || !spendPower("bomb", 35)) return;
  revealAround(state.activeCell.row, state.activeCell.col, 8);
  message.textContent = "Explosão doce! Um pedaço da grade abriu.";
  burstConfetti(42);
  updateStats();
}

function cleanWrongLetters() {
  const wrongCells = grid.flat().filter((cell) => {
    return cell.answer && cell.input.value && cell.input.value !== cell.answer;
  });

  if (!wrongCells.length) {
    message.textContent = "Nenhuma letra errada na grade.";
    return;
  }

  if (!spendPower("clean", 25)) return;

  wrongCells.forEach((cell) => {
    cell.input.value = "";
    cell.element.classList.remove("wrong");
  });

  message.textContent = `${wrongCells.length} letra${wrongCells.length > 1 ? "s" : ""} saiu do caminho.`;
  updateStats();
}

function revealWord() {
  const word = getActiveWord();
  const revealable = getWordCells(word).filter(({ row, col }, index) => {
    const cell = grid[row][col];
    return !isLocked(cell) && cell.input.value !== word.answer[index];
  });

  if (!revealable.length) {
    message.textContent = "Essa palavra já está revelada ou presa.";
    return;
  }

  if (!spendPower("reveal", 45)) return;

  revealable.forEach(({ row, col }) => {
    const cell = grid[row][col];
    cell.input.value = cell.answer;
    scoreCorrectCell(row, col, true);
  });
  updateStats();

  if (!state.session.completed) {
    message.textContent = `Palavra ${word.number} revelada.`;
  }
  burstConfetti(38);
}

function resetPuzzle() {
  startSession(state.activeLevelIndex);
  message.textContent = "Fase reiniciada. O reino espera outra tentativa.";
}

function revealAround(row, col, limit) {
  const spots = [];
  for (let r = row - 1; r <= row + 1; r += 1) {
    for (let c = col - 1; c <= col + 1; c += 1) {
      const cell = grid[r]?.[c];
      if (cell?.answer && !isLocked(cell) && cell.input.value !== cell.answer) {
        spots.push([r, c]);
      }
    }
  }

  spots.slice(0, limit).forEach(([r, c]) => {
    grid[r][c].input.value = grid[r][c].answer;
    scoreCorrectCell(r, c, true);
    sparkleAtCell(grid[r][c].element, 8);
  });
}

function isWordSolved(word) {
  return getWordCells(word).every(({ row, col }, index) => grid[row][col].input.value === word.answer[index]);
}

function checkSolvedWords(preferredWordId) {
  const orderedWords = [...state.words].sort((a, b) => {
    if (a.id === preferredWordId) return -1;
    if (b.id === preferredWordId) return 1;
    return a.number - b.number;
  });

  orderedWords.forEach((word) => {
    if (!state.session.solvedWords.has(word.id) && isWordSolved(word)) {
      state.session.solvedWords.add(word.id);
      celebrateWord(word, word.id === preferredWordId);
    }
  });
}

function celebrateWord(word, primary = false) {
  getWordCells(word).forEach(({ row, col }) => {
    const element = grid[row][col].element;
    element.classList.add("word-complete");
    sparkleAtCell(element, primary ? 11 : 7);
    setTimeout(() => element.classList.remove("word-complete"), 720);
  });
  if (primary) {
    burstConfetti(34);
  }
  message.textContent = `Palavra ${word.number} completa!`;
  playTone(primary ? 980 : 900, primary ? 0.11 : 0.08, "triangle");
}

function isLocked(cell) {
  return cell.specials.some((special) => {
    if (special.type !== "ice" && special.type !== "caramel") return false;
    return state.session.correctCount < special.unlockAt && cell.input?.value !== cell.answer;
  });
}

function refreshLocks() {
  grid.flat().forEach((cell) => {
    if (!cell.answer || !cell.input) return;
    const locked = isLocked(cell);
    cell.input.disabled = locked;
    cell.input.ariaLabel = cellLabel(Number(cell.element.dataset.row), Number(cell.element.dataset.col));
    cell.element.classList.toggle("locked", locked);
  });
}

function finishLevel() {
  state.session.completed = true;
  clearInterval(timerId);

  const earnedStars = calculateStars();
  const previous = save.levelStats[state.level.id] || { stars: 0, bestScore: 0 };
  const coinReward = 35 + earnedStars * 20 + Math.max(0, state.session.bestCombo - 4);
  const xpReward = 60 + earnedStars * 35 + state.words.length * 5;

  save.coins += coinReward;
  save.xp += xpReward;
  save.levelStats[state.level.id] = {
    completed: true,
    stars: Math.max(previous.stars || 0, earnedStars),
    bestScore: Math.max(previous.bestScore || 0, Math.round(state.session.score)),
    bestCombo: Math.max(previous.bestCombo || 0, state.session.bestCombo)
  };

  if (!save.collection.includes(state.level.item)) {
    save.collection.push(state.level.item);
  }

  if (state.activeLevelIndex + 1 === save.unlocked && save.unlocked < LEVELS.length) {
    save.unlocked += 1;
  }

  const dailyBonus = claimDailyBonus();
  saveProgress();
  renderCampaign();
  renderCollection();
  updateStory(state.level.win);
  message.textContent = "Vitória doce! A grade está completa.";
  burstConfetti(140);
  playWin();
  showResult(earnedStars, coinReward + dailyBonus, xpReward, dailyBonus);
}

function calculateStars() {
  if (!state.session) return 0;
  if (state.session.completed) {
    if (state.session.mistakes === 0 && state.session.assists < 1 && !state.session.timedOut) return 3;
    if (state.session.mistakes <= 4 && state.session.assists <= 3) return 2;
    return 1;
  }

  let estimate = 3;
  if (state.session.mistakes > 0 || state.session.assists >= 1 || state.session.timedOut) estimate -= 1;
  if (state.session.mistakes > 4 || state.session.assists > 3) estimate -= 1;
  return Math.max(1, estimate);
}

function stars(count) {
  return "★".repeat(count) + "☆".repeat(3 - count);
}

function showResult(earnedStars, coins, xp, dailyBonus) {
  lastFocusedElement = document.activeElement;
  resultTitle.textContent = earnedStars === 3 ? "Perfeito açucarado!" : "Vitória doce!";
  resultStars.textContent = stars(earnedStars);
  resultStars.ariaLabel = `${earnedStars} de 3 estrelas`;
  resultSummary.textContent = `+${coins} moedas, +${xp} XP, combo máximo ${state.session.bestCombo}x.${dailyBonus ? " Bônus diário coletado." : ""}`;
  nextLevelBtn.disabled = state.activeLevelIndex >= LEVELS.length - 1;
  resultModal.classList.remove("hidden");
  resultModal.setAttribute("aria-hidden", "false");
  resultCard.focus({ preventScroll: true });
}

function hideResult() {
  resultModal.classList.add("hidden");
  resultModal.setAttribute("aria-hidden", "true");
  lastFocusedElement?.focus?.({ preventScroll: true });
}

function claimDailyBonus() {
  const today = new Date().toISOString().slice(0, 10);
  if (save.daily.date !== today) {
    save.daily = { date: today, claimed: false };
  }
  if (!save.daily.claimed) {
    save.daily.claimed = true;
    save.coins += 30;
    return 30;
  }
  return 0;
}

function updateDailyCard() {
  const today = new Date().toISOString().slice(0, 10);
  if (save.daily.date === today && save.daily.claimed) {
    dailyText.textContent = "Bônus de hoje coletado.";
  } else {
    dailyText.textContent = "Complete uma fase hoje: +30 moedas.";
  }
}

function updatePowerButtons() {
  setPowerButton("#hintBtn", "Dica", "revelar uma letra da palavra selecionada", "hint", 20);
  setPowerButton("#bombBtn", "Explodir", "revelar letras próximas da casa selecionada", "bomb", 35);
  setPowerButton("#cleanBtn", "Limpar", "remover letras erradas da grade", "clean", 25);
  setPowerButton("#revealBtn", "Revelar", "revelar a palavra selecionada", "reveal", 45);
  coinText.textContent = save.coins;
  walletBadge.textContent = `${save.coins} moedas`;
}

function setPowerButton(selector, label, description, type, cost) {
  const button = document.querySelector(selector);
  const inventory = Math.max(0, Number(save.inventory[type]) || 0);
  const canPay = save.coins >= cost;
  const badgeText = inventory > 0 ? `Grátis x${inventory}` : canPay ? `Usar -${cost}` : "Sem moedas";
  const badgeClass = inventory > 0 ? "free" : canPay ? "cost" : "empty";
  button.disabled = inventory <= 0 && !canPay;
  button.innerHTML = `<span class="button-label">${label}</span><span class="power-badge ${badgeClass}">${badgeText}</span>`;
  button.ariaLabel = `${label}: ${description}. ${powerAriaLabel(type, cost)}`;
}

function powerAriaLabel(type, cost) {
  const inventory = Math.max(0, Number(save.inventory[type]) || 0);
  return inventory > 0
    ? `${inventory} ${inventory > 1 ? "usos disponíveis" : "uso disponível"}.`
    : save.coins >= cost
      ? `Usa ${cost} moedas. Saldo atual: ${save.coins} moedas.`
      : `Indisponível. Custa ${cost} moedas e seu saldo atual é ${save.coins} moedas.`;
}

function getWordsByNumber() {
  return [...state.words].sort((a, b) => a.number - b.number || a.direction.localeCompare(b.direction));
}

function directionLabel(direction) {
  return direction === "across" ? "horizontal" : "vertical";
}

function cellLabel(row, col) {
  const cell = grid[row][col];
  const word = cell.words.map((id) => state.words.find((item) => item.id === id)).find(Boolean);
  const special = cell.specials.map((item) => specialName(item.type)).filter(Boolean).join(", ");
  const locked = isLocked(cell) ? " Bloqueada temporariamente." : "";
  const specialText = special ? ` Casa especial: ${special}.` : "";
  return `Casa de letra, linha ${row + 1}, coluna ${col + 1}, pista ${word?.number || ""} ${word ? directionLabel(word.direction) : ""}.${specialText}${locked}`;
}

function specialName(type) {
  return {
    caramel: "caramelo",
    ice: "gelo",
    bomb: "explosiva",
    rainbow: "arco-íris",
    shine: "brilhante"
  }[type];
}

function startTimer() {
  if (!state.level.timeLimit) {
    timerBadge.textContent = "Sem tempo";
    return;
  }

  updateTimerBadge();
  timerId = setInterval(() => {
    if (state.session.completed) return;
    state.session.timeLeft -= 1;
    updateTimerBadge();

    if (state.session.timeLeft <= 0) {
      clearInterval(timerId);
      state.session.timedOut = true;
      state.session.mistakes += 3;
      message.textContent = "O sino tocou! Ainda dá para terminar, mas as estrelas sentiram.";
      playTone(120, 0.25, "sawtooth", 0.035);
      updateStats();
    }
  }, 1000);
}

function updateTimerBadge() {
  const minutes = Math.max(0, Math.floor(state.session.timeLeft / 60));
  const seconds = Math.max(0, state.session.timeLeft % 60).toString().padStart(2, "0");
  timerBadge.textContent = `${minutes}:${seconds}`;
  timerBadge.classList.toggle("urgent", state.session.timeLeft <= 30 && state.session.timeLeft > 0);
}

function sparkleAtCell(element, amount = 12) {
  const rect = element.getBoundingClientRect();
  addParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, amount);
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
  selectCell(state.activeCell?.row ?? 0, state.activeCell?.col ?? 0);
});

downBtn.addEventListener("click", () => {
  state.direction = "down";
  selectCell(state.activeCell?.row ?? 0, state.activeCell?.col ?? 0);
});

document.querySelector("#checkBtn").addEventListener("click", checkPuzzle);
document.querySelector("#hintBtn").addEventListener("click", giveHint);
document.querySelector("#bombBtn").addEventListener("click", useBombPower);
document.querySelector("#cleanBtn").addEventListener("click", cleanWrongLetters);
document.querySelector("#revealBtn").addEventListener("click", revealWord);
document.querySelector("#resetBtn").addEventListener("click", resetPuzzle);

soundBtn.addEventListener("click", () => {
  state.sound = !state.sound;
  soundBtn.setAttribute("aria-pressed", String(state.sound));
  soundBtn.ariaLabel = state.sound ? "Som ligado" : "Som desligado";
  soundBtn.title = state.sound ? "Som ligado" : "Som desligado";
  soundBtn.textContent = state.sound ? "♪" : "×";
});

nextLevelBtn.addEventListener("click", () => {
  hideResult();
  startSession(Math.min(state.activeLevelIndex + 1, LEVELS.length - 1));
});

replayLevelBtn.addEventListener("click", () => {
  hideResult();
  startSession(state.activeLevelIndex);
});

closeResultBtn.addEventListener("click", () => {
  hideResult();
  showMapView(state.activeLevelIndex);
});

mapBackBtn.addEventListener("click", () => {
  showMapView(state.activeLevelIndex);
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();
soundBtn.ariaLabel = "Som ligado";
showMapView(campaignIndex());

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
