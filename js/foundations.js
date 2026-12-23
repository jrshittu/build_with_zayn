const units = [
  {
    title: "Meet the keyboard",
    activities: ["Home row letters", "Single & double click", "Mouse accuracy"],
    game: "Fruit Keyboard Dash",
    description: "Catch falling fruit by pressing its home-row letter.",
    type: "keys",
    category: "typing",
    targets: ["A", "S", "D", "F", "J", "K", "L"],
    icons: ["🍎", "🍊", "🍋", "🍇", "🍓", "🍉", "🍐", "🍒"],
    goal: 10,
  },
  {
    title: "Left and right hands",
    activities: ["Top-row letters", "Clicking menu items", "Copy & paste"],
    game: "Shortcut Treasure Hunt",
    description: "Explore keyboard keys, menus, mouse actions and copy/paste missions.",
    type: "shortcut",
    category: "computer",
    goal: 12,
    questions: [
      ["You selected a picture. Which shortcut copies it?", ["Ctrl/Cmd + C", "Ctrl/Cmd + V", "Ctrl/Cmd + S"], 0, "shortcut"],
      ["You copied a sentence. Which shortcut pastes it?", ["Ctrl/Cmd + Z", "Ctrl/Cmd + V", "Ctrl/Cmd + C"], 1, "shortcut"],
      ["Which top-row key sits above F?", ["R", "T", "U", "P"], 0, "top-row"],
      ["Which top-row key sits above J?", ["U", "Y", "T", "P"], 0, "top-row"],
      ["Which shortcut saves your work?", ["Ctrl/Cmd + S", "Ctrl/Cmd + X", "Ctrl/Cmd + P"], 0, "shortcut"],
      ["You made a mistake. Which shortcut undoes it?", ["Ctrl/Cmd + Z", "Ctrl/Cmd + C", "Ctrl/Cmd + V"], 0, "shortcut"],
      ["Which group is on the keyboard's top row?", ["Q W E R T", "A S D F G", "Z X C V B"], 0, "top-row"],
      ["Which letter is on the far right of the top row?", ["P", "Q", "T", "G"], 0, "top-row"],
      ["Which shortcut selects all the text?", ["Ctrl/Cmd + A", "Ctrl/Cmd + S", "Ctrl/Cmd + X"], 0, "shortcut"],
      ["Which shortcut cuts selected text?", ["Ctrl/Cmd + X", "Ctrl/Cmd + V", "Ctrl/Cmd + Z"], 0, "shortcut"],
      ["Where do you usually find Copy and Paste?", ["Edit", "View", "Insert"], 0, "menu"],
      ["Which menu usually has Save?", ["File", "View", "Help"], 0, "menu"],
      ["Where would you look to open a saved project?", ["File → Open", "Edit → Open", "View → Open"], 0, "menu"],
      ["Where might you find Print?", ["File", "Edit", "View"], 0, "menu"],
      ["Which menu would you click to find Paste?", ["Edit", "File", "View"], 0, "menu"],
      ["What happens when you click a menu name once?", ["Its choices open", "The computer turns off", "The file is deleted"], 0, "mouse"],
      ["How can you select a whole sentence with a mouse?", ["Drag across the words", "Scroll past it", "Click the screen corner"], 0, "mouse"],
      ["What can a double-click do to a word?", ["Select the word", "Paste a picture", "Undo typing"], 0, "mouse"],
      ["How do you usually open a file on the desktop?", ["Double-click it", "Scroll over it", "Press the spacebar"], 0, "mouse"],
      ["What does one click on a file usually do?", ["Selects it", "Copies it", "Renames it"], 0, "mouse"],
      ["What is the clipboard?", ["A temporary place for copied or cut items", "A folder for every photo", "A keyboard key"], 0, "clipboard"],
      ["After copying a picture, what should you do to place it elsewhere?", ["Go there and paste", "Close the computer", "Undo the copy"], 0, "clipboard"],
      ["When you copy text, what happens to the original?", ["It stays where it is", "It disappears", "It changes color"], 0, "clipboard"],
      ["Which order copies text into a new place?", ["Select, copy, choose a place, paste", "Paste, close, select, copy", "Save, print, undo, paste"], 0, "clipboard"],
    ],
  },
  {
    title: "Letters with confidence",
    activities: ["Whole keyboard", "Drag and drop", "Save a file"],
    game: "Character Rescue Dash",
    description: "Rescue your character friends by typing the letters they carry.",
    type: "keys",
    category: "typing",
    targets: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
    characters: ["🤖", "🐱", "🦊", "🐸", "🦄", "👾", "🐼", "🐙", "👽", "🐻"],
    icons: ["☄️", "🌟", "🚀", "🪐"],
    goal: 10,
  },
  {
    title: "Words and shortcuts",
    activities: ["Short words", "Undo and redo", "Find a folder"],
    game: "Word Rocket",
    description: "Choose a rocket buddy and type the number of characters shown to launch together.",
    type: "word",
    category: "typing",
    characters: [
      { emoji: "🤖", name: "Robo" },
      { emoji: "🦊", name: "Foxy" },
      { emoji: "🐱", name: "Pixel" },
      { emoji: "🐸", name: "Bubbles" },
    ],
    words: [
      "SUN", "MOON", "STAR", "KITE", "FROG", "BOOK",
      "TREE", "CLOUD", "ROBOT", "PIZZA", "TIGER", "APPLE",
      "COMET", "PANDA", "PLANT", "PLANET", "MOUSE", "RIVER",
    ],
    goal: 10,
  },
  {
    title: "Numbers and symbols",
    activities: ["Numbers 0–9", "Scroll and menu", "Rename and reopen"],
    game: "Number Pop",
    description: "Pop number bubbles by typing the number on them.",
    type: "keys",
    category: "typing",
    targets: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    icons: ["🔵", "🟡", "🟣", "🟢"],
    goal: 10,
  },
  {
    title: "Type and communicate",
    activities: ["Simple sentences", "Right-click", "File mission"],
    game: "Silly Sentence Sprint",
    description: "Type the number of characters shown. Any keys count, so spelling is not scored.",
    type: "word",
    category: "typing",
    words: [
      "A CAT CAN CODE.",
      "THE MOON IS BLUE!",
      "I LIKE BIG ROBOTS.",
      "WE CAN MAKE A GAME.",
      "MY ROBOT CAN DANCE.",
      "A FOX FOUND A STAR.",
      "LET US BUILD A STORY.",
      "THE PUPPY CHASES CLOUDS.",
      "I SAVED MY PROJECT TODAY.",
      "OUR ROCKET IS READY TO FLY.",
      "A GREEN DRAGON LOVES MUSIC.",
      "WE MADE A SECRET CODE!",
      "THE LITTLE ROBOT WAVED HELLO.",
      "MY FRIENDS HELP ME LEARN.",
      "LET US TRY A NEW IDEA.",
      "THE BLUE TURTLE MOVED SLOWLY.",
      "I CAN FIX A BUG AND TEST IT.",
      "WE BUILT A WORLD OF OUR OWN.",
    ],
    goal: 10,
  },
  {
    title: "Mouse accuracy",
    activities: ["Steady pointer control", "Click targets precisely", "Track and recover misses"],
    game: "Bubble Pop Blaster",
    description: "Aim at the floating bubbles and pop them with a click. Higher difficulty means smaller, quicker targets.",
    type: "target",
    category: "mouse",
    goal: 12,
  },
  {
    title: "Drag and drop",
    activities: ["Pick up a file", "Drag to the matching folder", "Drop carefully"],
    game: "Organize the Project",
    description: "Drag each project item into its matching folder. You can also click an item, then click a folder.",
    type: "drag",
    category: "mouse",
    goal: 12,
    dragItems: [
      ["🌟", "Star sticker", "Pictures"],
      ["🐸", "Frog character", "Characters"],
      ["🎵", "Theme music", "Sounds"],
      ["📖", "Story page", "Stories"],
      ["🎨", "Background art", "Pictures"],
      ["🚀", "Rocket character", "Characters"],
      ["🔔", "Bell sound", "Sounds"],
      ["📚", "Ending page", "Stories"],
    ],
  },
  {
    title: "Mouse explorer",
    activities: ["Single-click to select", "Double-click to open", "Right-click a menu", "Scroll to find a file"],
    game: "Desktop Explorer",
    description: "Practice real mouse actions in a safe pretend desktop.",
    type: "mouse-quest",
    category: "mouse",
    goal: 18,
    characters: [
      ["🚀", "Rocket"],
      ["🦊", "Foxy"],
      ["🐸", "Bubbles"],
      ["🐼", "Panda"],
      ["🦄", "Uni"],
      ["🐙", "Octo"],
      ["🐻", "Bear"],
      ["🤖", "Robo"],
      ["🐱", "Pixel"],
      ["👾", "Spacey"],
      ["🐲", "Drago"],
      ["🐢", "Shelly"],
    ],
    tasks: [
      ["Click once to select Rocket's project.", "single", "Rocket project", "🚀"],
      ["Double-click the Story folder to open it.", "double", "Story folder", "📖"],
      ["Right-click Foxy's picture, then choose Copy.", "context", "Copy", "🦊"],
      ["Scroll down and click the final story page.", "scroll", "Final story page", "📄"],
      ["Click once to select the Sound folder.", "single", "Sound folder", "🎵"],
      ["Double-click the Character folder to open it.", "double", "Character folder", "🧑‍🎨"],
      ["Right-click Panda's project, then choose Rename.", "context", "Rename", "🐼"],
      ["Scroll down and find the Save note.", "scroll", "Save note", "💾"],
      ["Click once to select Uni's backdrop file.", "single", "Backdrop file", "🦄"],
      ["Double-click the My Projects folder.", "double", "My Projects", "📁"],
      ["Right-click Octo's music file, then choose Open.", "context", "Open", "🐙"],
      ["Scroll down and click the Share card.", "scroll", "Share card", "📣"],
      ["Click once to select Bubbles's game.", "single", "Frog game", "🐸"],
      ["Double-click the Robo folder to open it.", "double", "Robo folder", "🤖"],
      ["Right-click Pixel's sticker, then choose Copy.", "context", "Copy", "🐱"],
      ["Scroll down and find Drago's scene.", "scroll", "Dragon scene", "🐲"],
      ["Click once to select Shelly's story.", "single", "Turtle story", "🐢"],
      ["Right-click Spacey's sound, then choose Rename.", "context", "Rename", "👾"],
    ],
  },
  {
    title: "Sequence the screen",
    activities: ["First/next/finally", "Drag puzzle", "ScratchJr story plan"],
    game: "Story Stepper",
    description: "Pick the story moments in order: beginning, next, then ending.",
    type: "order",
    category: "computer",
    items: ["Pick a character", "Choose a scene", "Add movement", "Tap the green flag"],
    practiceRounds: [
      ["Pick a character", "Choose a background", "Add dialogue", "Test the story"],
      ["Plan the story", "Choose a character", "Add a problem", "Create an ending"],
      ["Open the project", "Make one change", "Run the project", "Save your work"],
      ["Choose a sprite", "Pick a backdrop", "Add a sound", "Press the green flag"],
      ["Sketch the scene", "Place the character", "Add an action", "Preview the story"],
    ],
    goal: 4,
  },
  {
    title: "Events and characters",
    activities: ["Tap triggers", "Mouse moves", "Add character"],
    game: "Wake the Character",
    description: "Tap the character when its signal lights up.",
    type: "target",
    category: "mouse",
    goal: 10,
  },
  {
    title: "Loops in play",
    activities: ["Repeat actions", "Target practice", "TicTacToe project"],
    game: "Repeat the Rhythm",
    description: "Watch a fruit pattern, then repeat it in the same order.",
    type: "memory",
    category: "computer",
    goal: 1,
  },
  {
    title: "Story building",
    activities: ["Multi-page story", "Typing labels", "Character path"],
    game: "Storyboard Scramble",
    description: "Put the story moments into a beginning, middle and end.",
    type: "order",
    category: "computer",
    items: ["Meet the hero", "Find a problem", "Try a solution", "Celebrate the ending"],
    goal: 4,
  },
  {
    title: "Build and test",
    activities: ["Trial run", "Fix mistakes", "Save project"],
    game: "Bug Bouncer",
    description: "Choose a fix to help each project run again.",
    type: "quiz",
    category: "computer",
    goal: 12,
    questions: [
      ["The character will not move. What do you check?", ["Movement block", "Page color", "Speaker volume"], 0],
      ["A click does nothing. What might be missing?", ["A start event", "A new folder", "A bigger font"], 0],
      ["Your score starts at 5 by mistake. What should it start at?", ["0", "50", "A picture"], 0],
      ["A project works once, then stops. What should you test?", ["Run it again", "Rename the computer", "Turn off the screen"], 0],
      ["The character moves too quickly. What could you adjust?", ["Add a wait or change the speed", "Change the file name", "Hide the character"], 0],
      ["The background looks different, but the game still works. Is that a bug?", ["Not necessarily", "Always", "Only on Tuesdays"], 0],
      ["A movement block runs before the start event. What should you check?", ["The block order", "The screen brightness", "The folder color"], 0],
      ["A repeat loop stops too early. What should you inspect?", ["The repeat count", "The character's name", "The mouse battery"], 0],
      ["How is it easiest to find which change caused a bug?", ["Change one thing, then test", "Change everything at once", "Delete the whole project"], 0],
      ["You fixed a project. What should you do before closing it?", ["Save the project", "Unplug the keyboard", "Rename every folder"], 0],
      ["The project does not start from the green flag. What do you inspect?", ["The start event", "The font size", "The desktop picture"], 0],
      ["The score carries over from the last round. What might be missing?", ["Reset the score at the start", "Add another character", "Change the background"], 0],
      ["A sound plays at the wrong time. What should you check?", ["Its event or trigger", "The file extension", "The page margin"], 0],
      ["A character is stuck at the edge. What is a useful first step?", ["Test its movement path", "Change the project title", "Open a different app"], 0],
      ["A bug appears on one story page. What should you test?", ["That page and its blocks", "Every computer setting", "The keyboard language"], 0],
      ["After testing a fix, the problem remains. What should you do?", ["Try another small change and test again", "Stop saving forever", "Delete the start button"], 0],
    ],
  },
  {
    title: "Foundations showcase",
    activities: ["Digital drawing", "12 quiz items", "Badge and portfolio"],
    game: "Pixel Badge Party",
    description: "Stamp colorful shapes to make your own badge.",
    type: "draw",
    category: "computer",
    goal: 10,
  },
];

const roadmapGrid = document.getElementById("roadmapGrid");
const gameBox = document.getElementById("unitGameBox");
const gameFeedback = document.getElementById("unitGameFeedback");
const gamePanel = document.querySelector(".unit-game-panel");
const gameTimerSelect = document.getElementById("gameTimer");
const gameDifficultySelect = document.getElementById("gameDifficulty");
const gameTimeLeft = document.getElementById("gameTimeLeft");
const gamePlayButton = document.getElementById("gamePlay");
const gamePauseButton = document.getElementById("gamePause");
const gameFinishButton = document.getElementById("gameFinish");
const gameNextButton = document.getElementById("gameNext");
const gameFullscreenButton = document.getElementById("gameFullscreen");
const activeGameBest = document.getElementById("activeGameBest");
const activeGameLives = document.getElementById("activeGameLives");
const progressKey = "buildwithzayn-foundations-level-progress-v2";
const legacyProgressKey = "buildwithzayn-foundations-level-progress-v1";
const highScoresKey = "buildwithzayn-foundations-high-scores-v2";
const legacyHighScoresKey = "buildwithzayn-foundations-high-scores-v1";
const stageProgressKey = "buildwithzayn-foundations-stage-progress-v1";
const legacyUnitIndexMap = new Map([
  [6, 9], [7, 10], [8, 11], [9, 12], [10, 13], [11, 14],
  [12, 6], [13, 7], [14, 8],
]);
const mapLegacyUnitIndex = (index) => legacyUnitIndexMap.get(index) ?? index;
const maxLives = 5;
let completedUnits = [];
let highScores = {};
let stageProgress = {};
try {
  const savedStageProgress = JSON.parse(localStorage.getItem(stageProgressKey) ?? "{}");
  if (savedStageProgress && typeof savedStageProgress === "object" && !Array.isArray(savedStageProgress)) {
    stageProgress = savedStageProgress;
  }
} catch (error) {
  console.error("Could not read saved Foundations stage progress.", error);
}
try {
  const currentProgress = localStorage.getItem(progressKey);
  const isLegacyProgress = currentProgress === null;
  const legacyProgress = isLegacyProgress ? localStorage.getItem(legacyProgressKey) : null;
  const savedProgress = JSON.parse(currentProgress ?? legacyProgress ?? "[]");
  if (Array.isArray(savedProgress)) {
    completedUnits = [...new Set(savedProgress
      .filter((unitIndex) => Number.isInteger(unitIndex) && unitIndex >= 0)
      .map((unitIndex) => isLegacyProgress ? mapLegacyUnitIndex(unitIndex) : unitIndex)
      .filter((unitIndex) => unitIndex < units.length))];
    if (legacyProgress !== null) {
      try {
        localStorage.setItem(progressKey, JSON.stringify(completedUnits));
      } catch (error) {
        console.error("Could not migrate saved Foundations progress.", error);
      }
    }
  }
} catch (error) {
  console.error("Could not read saved Foundations progress.", error);
}
try {
  const currentHighScores = localStorage.getItem(highScoresKey);
  const isLegacyHighScores = currentHighScores === null;
  const legacyHighScores = isLegacyHighScores ? localStorage.getItem(legacyHighScoresKey) : null;
  const savedHighScores = JSON.parse(currentHighScores ?? legacyHighScores ?? "{}");
  if (savedHighScores && typeof savedHighScores === "object" && !Array.isArray(savedHighScores)) {
    highScores = isLegacyHighScores
      ? Object.fromEntries(Object.entries(savedHighScores).map(([scoreKey, score]) => {
        const match = scoreKey.match(/^(\d+):(.*)$/);
        return match
          ? [`${mapLegacyUnitIndex(Number(match[1]))}:${match[2]}`, score]
          : [scoreKey, score];
      }))
      : savedHighScores;
    if (legacyHighScores !== null) {
      try {
        localStorage.setItem(highScoresKey, JSON.stringify(highScores));
      } catch (error) {
        console.error("Could not migrate Foundations high scores.", error);
      }
    }
  }
} catch (error) {
  console.error("Could not read Foundations high scores.", error);
}

function isTimedQuestionStage() {
  return currentStage === 2 || (currentStage === 1 && currentUnit !== 0);
}

function isChallengeStage() {
  return currentStage === 1;
}

function getQuizQuestionTotal(unit, stage = currentStage) {
  if (!unit) return 0;
  if (stage === 2) return getReviewQuestions(unit).length;
  if (stage === 1) return getChallengeQuestions(unit).length;
  return 0;
}

function failQuizAttempt(reason) {
  levelFinished = true;
  levelPassed = false;
  gameEndReason = "quiz-failed";
  gameRunning = false;
  gamePaused = false;
  stopCurrentGame();
  gamePanel.classList.remove("paused", "playing");
  showGameOverlay(
    currentStage === 2 ? "Quiz failed — 70% pass mark" : "Challenge failed — 70% pass mark",
    reason,
    "❌",
    "↻ Retake"
  );
  gameFeedback.textContent = reason;
  gameFeedback.className = "game-feedback error";
  setGameControlState();
}

let currentUnit = null;
let currentStage = 0;
let currentScore = 0;
let currentGoal = 0;
let livesRemaining = 5;
let currentKeyHandler = null;
let currentGameStart = null;
let currentGamePause = null;
let currentGameResume = null;
let countdownTimer = null;
let celebrationTimer = null;
let remainingSeconds = 60;
let gameRunning = false;
let gamePaused = false;
let levelPassed = false;
let gameEndReason = "";
let orderIndex = 0;
let quizIndex = 0;
let memoryPattern = [];
let memoryInput = [];
let selectedPaint = "#e86d4b";
let levelFinished = false;
let highScoreCelebrated = false;
let keyboardSpawnedDrops = 0;
let keyboardCaughtDrops = 0;

const difficultySettings = {
  easy: { goalFactor: 0.5, fallTime: 7, fruitCount: 1, lives: 5, memoryLength: 3 },
  speed: { goalFactor: 0.75, fallTime: 4.5, fruitCount: 1, lives: 4, memoryLength: 4 },
  hard: { goalFactor: 1, fallTime: 3.2, fruitCount: 2, lives: 3, memoryLength: 5 },
  advanced: { goalFactor: 1.25, fallTime: 2.2, fruitCount: 3, lives: 2, memoryLength: 6 },
};

function getCurrentGoal(unit) {
  const settings = difficultySettings[getEffectiveDifficulty()] || difficultySettings.easy;
  if (currentStage === 2) return getReviewQuestions(unit).length;
  if (currentStage === 1) {
    if (unit.title === "Meet the keyboard") return 8;
    return Math.max(1, getChallengeQuestions(unit).length);
  }
  if (unit.type === "shortcut" || unit.type === "quiz") {
    const practiceQuestionCount = getStageItems(unit.questions).length;
    return Math.min(
      practiceQuestionCount,
      Math.max(1, Math.round(unit.goal * settings.goalFactor))
    );
  }
  if (unit.type === "memory") {
    return { easy: 1, speed: 2, hard: 2, advanced: 3 }[getEffectiveDifficulty()];
  }
  return Math.max(1, Math.round(unit.goal * settings.goalFactor));
}

function getEffectiveDifficulty() {
  const difficultyOrder = ["easy", "speed", "hard", "advanced"];
  const selectedIndex = difficultyOrder.indexOf(gameDifficultySelect.value);
  if (currentStage !== 1 || selectedIndex < 0) return gameDifficultySelect.value;
  return difficultyOrder[Math.min(selectedIndex + 1, difficultyOrder.length - 1)];
}

function getStageItems(items) {
  if (!Array.isArray(items) || items.length < 2 || currentStage === 2) return items || [];
  const splitIndex = Math.ceil(items.length / 2);
  return currentStage === 1 ? items.slice(splitIndex) : items.slice(0, splitIndex);
}

function getReviewQuestions(unit) {
  if (unit.questions?.length) {
    return unit.questions.map(([prompt, answers, correct]) => {
      return { prompt, answers, correct };
    });
  }

  if (unit.type === "mouse-quest" && unit.tasks?.length) {
    const actions = ["Click once", "Double-click", "Right-click and choose the menu action", "Scroll down, then click"];
    const actionIndex = { single: 0, double: 1, context: 2, scroll: 3 };
    return unit.tasks.map((task) => {
      const correct = actionIndex[task[1]];
      const answers = [...actions];
      if (task[1] === "context") answers[correct] = `Right-click, then choose ${task[2]}`;
      if (task[1] === "scroll") answers[correct] = `Scroll down, then click ${task[2]}`;
      return { prompt: task[0], answers, correct };
    });
  }

  if (unit.type === "drag" && unit.dragItems?.length) {
    const folders = ["Characters", "Pictures", "Sounds", "Stories"];
    return unit.dragItems.map((item) => {
      return {
        prompt: `Which folder should ${item[1]} go in?`,
        answers: folders,
        correct: folders.indexOf(item[2]),
      };
    });
  }

  if (unit.type === "word" && unit.words?.length) {
    return unit.words.map((word) => {
      const correctAnswer = word.length;
      const answers = [...new Set([correctAnswer, Math.max(1, correctAnswer - 1), correctAnswer + 1, correctAnswer + 2])]
        .slice(0, 3)
        .map(String);
      return {
        prompt: `How many characters are in “${word}”, including spaces and punctuation?`,
        answers,
        correct: answers.indexOf(String(correctAnswer)),
      };
    });
  }

  if (unit.type === "keys" && unit.targets?.length) {
    const numericTargets = unit.targets.every((key) => /^\d$/.test(key));
    if (numericTargets) {
      return [
        { prompt: "A code is _5_. Which pair fills the blanks if the digits run outward from 5?", answers: ["3 and 4", "4 and 6", "6 and 7"], correct: 1 },
        { prompt: "Which is the smallest number in 0–9?", answers: ["0", "1", "9"], correct: 0 },
        { prompt: "On a keyboard, which hand usually types 4 and 5 on the top number row?", answers: ["Left hand", "Right hand", "Neither hand"], correct: 0 },
        { prompt: "A semicolon (;) is not a number. Where is it usually found?", answers: ["On the letter home row", "Inside the number pad", "On the spacebar"], correct: 0 },
        { prompt: "Which statement about 0–9 is true?", answers: ["They are ten digits", "They are ten letters", "They are punctuation only"], correct: 0 },
        { prompt: "Which number sits between 3 and 5?", answers: ["4", "2", "6"], correct: 0 },
        { prompt: "To type a colon (:), which punctuation key is shifted?", answers: [";", "=", "7"], correct: 0 },
        { prompt: "Which pair are both on the left side of a US keyboard's number row?", answers: ["1 and 5", "7 and 9", "8 and 0"], correct: 0 },
        { prompt: "What is 9 - 4?", answers: ["5", "4", "6"], correct: 0 },
        { prompt: "Which key is normally below the semicolon on some layouts?", answers: ["L", "Z", "/"], correct: 0 },
        { prompt: "You need to type 20. How many number keys are in that sequence?", answers: ["2", "3", "1"], correct: 0 },
        { prompt: "Which digits are even?", answers: ["0, 2, 4, 6, 8", "1, 3, 5, 7, 9", "0, 1, 2, 3, 4"], correct: 0 },
        { prompt: "In a passcode, 1, 2, 3 is different from 3, 2, 1 because…", answers: ["The order matters", "The digits are different", "Both sequences are always equal"], correct: 0 },
        { prompt: "Which key is a symbol, not a number?", answers: [";", "7", "0"], correct: 0 },
      ];
    }
    return [
      { prompt: "On a standard US keyboard, where does the main letter typing position live?", answers: ["Home row", "Number row", "Function-row only"], correct: 0 },
      { prompt: "ASDF is grouped on which side?", answers: ["Left hand", "Right hand", "Both hands split"], correct: 0 },
      { prompt: "JKL; is grouped on which side?", answers: ["Right hand", "Left hand", "Only a number pad"], correct: 0 },
      { prompt: "Which key is punctuation rather than a letter in ASDFJKL;?", answers: [";", "J", "F"], correct: 0 },
      { prompt: "Which two keys commonly have touch bumps for index-finger placement?", answers: ["F and J", "A and S", "K and L"], correct: 0 },
      { prompt: "Which fingers normally rest on F and J?", answers: ["Left and right index fingers", "Both pinkies", "Left and right middle fingers"], correct: 0 },
      { prompt: "A and ; are at opposite ends of the main home row. Which hands type them?", answers: ["Left and right", "Both left", "Both right"], correct: 0 },
      { prompt: "To type a colon (:), which key is commonly shifted?", answers: [";", "A", "J"], correct: 0 },
      { prompt: "Which set contains only left-hand home-row keys?", answers: ["A, S, D, F", "J, K, L, ;", "Q, W, E, R"], correct: 0 },
      { prompt: "Which set contains only right-hand home-row keys?", answers: ["J, K, L, ;", "A, S, D, F", "Z, X, C, V"], correct: 0 },
      { prompt: "In touch typing, K is normally assigned to the…", answers: ["Right middle finger", "Right ring finger", "Right pinky"], correct: 0 },
      { prompt: "If F and J are the index-finger anchors, what is the main benefit?", answers: ["You can find the home position without looking", "The keyboard becomes a number pad", "Every key uses one finger"], correct: 0 },
      { prompt: "S and L sit in the home-row groups. Which fingers usually handle them?", answers: ["Ring fingers", "Index fingers", "Thumbs"], correct: 0 },
      { prompt: "Which statement about ASDFJKL; is true?", answers: ["The letters/punctuation are arranged across left and right hands", "All of it is the top letter row", "It contains only symbols"], correct: 0 },
    ];
  }

  if (unit.type === "order" && unit.items?.length > 1) {
    const questions = unit.items.slice(0, -1).map((item, index) => ({
      prompt: `What comes after “${item}” in the plan?`,
      answers: [
        unit.items[index + 1],
        ...unit.items.filter((_, candidateIndex) => candidateIndex !== index + 1).slice(0, 2),
      ],
      correct: 0,
    }));
    questions.push({
      prompt: "Which step begins this plan?",
      answers: [unit.items[0], ...unit.items.slice(1, 3)],
      correct: 0,
    });
    questions.push({
      prompt: "Which step is the ending of this plan?",
      answers: [unit.items.at(-1), ...unit.items.slice(0, 2)],
      correct: 0,
    });
    questions.push({
      prompt: "Which step comes second in the plan?",
      answers: [unit.items[1], unit.items[0], unit.items.at(-1)],
      correct: 0,
    });
    return questions;
  }

  const fallbackQuestions = unit.type === "memory"
    ? [
        ["After watching a pattern, what should you do?", ["Repeat it in the same order", "Change the order", "Choose at random"], 0],
        ["What does a repeat loop do?", ["Runs steps more than once", "Deletes a character", "Closes a project"], 0],
        ["What should you do if you miss a pattern step?", ["Watch and try the sequence again", "Skip to the end", "Change the fruit"], 0],
        ["Why use a loop?", ["To repeat an action", "To rename a file", "To open a menu"], 0],
        ["How do you check a repeated pattern?", ["Compare each step in order", "Click any button", "Ignore the first step"], 0],
        ["If a loop repeats 3 times, how many times does its action run?", ["3 times", "Once", "Until the file closes"], 0],
        ["What should stay consistent when you repeat a pattern?", ["The order of its steps", "The screen color", "The folder name"], 0],
        ["A loop repeats the wrong action. What should you inspect?", ["The steps inside the loop", "The desktop picture", "The sound volume"], 0],
        ["How can you find an error in a repeating sequence?", ["Test one step at a time", "Change every step at once", "Skip the pattern"], 0],
        ["What is a useful way to make a loop easier to understand?", ["Keep its repeated steps together", "Put steps in random places", "Hide its start"], 0],
      ]
    : unit.type === "target"
      ? [
          ["What is the goal in this mouse activity?", ["Aim and click the target", "Type its name", "Drag it to a folder"], 0],
          ["What helps you click a small target?", ["Move the pointer carefully", "Scroll away", "Double-click elsewhere"], 0],
          ["What should you do after a missed click?", ["Aim again and try", "Close the project", "Change the keyboard"], 0],
          ["Which tool do you use to hit the target?", ["Mouse pointer", "Folder menu", "Text cursor"], 0],
          ["How can you improve your accuracy?", ["Steady pointer control", "Click without looking", "Move the page"], 0],
          ["A target moves before you click. What should you track?", ["Its new position", "Its old position only", "The folder name"], 0],
          ["What is a good way to click a small target?", ["Aim carefully before clicking", "Click far from it", "Scroll the page"], 0],
          ["A click misses. What is the next step?", ["Move the pointer onto the target and try again", "Open a menu", "Rename the target"], 0],
          ["Which action selects a visible target?", ["Click it with the pointer", "Type its color", "Save the page"], 0],
          ["What helps you avoid accidental misses?", ["Slow, controlled pointer movement", "Random clicks", "Dragging the page"], 0],
        ]
      : unit.type === "draw"
        ? [
            ["How do you add a mark to your badge?", ["Click the canvas", "Scroll the page", "Rename a folder"], 0],
            ["What can you choose before stamping?", ["A paint color", "A keyboard shortcut", "A file name"], 0],
            ["What does each canvas click add?", ["A badge stamp", "A new folder", "A menu"], 0],
            ["How can you make your badge colorful?", ["Choose different colors", "Close the canvas", "Delete the page"], 0],
            ["Where do your stamps go?", ["On the badge canvas", "In the keyboard", "In the file menu"], 0],
            ["What should you do before adding a blue stamp?", ["Select the blue swatch", "Rename the canvas", "Open a folder"], 0],
            ["How do you place a stamp near a corner?", ["Click that spot on the canvas", "Scroll to the page footer", "Press a letter key"], 0],
            ["What makes two stamps look different?", ["Their color or position", "The file menu", "The keyboard row"], 0],
            ["Where can you preview your badge?", ["On the canvas", "In the folder list", "In the timer"], 0],
            ["How do you add another shape to your badge?", ["Choose a color and click again", "Close the activity", "Rename a file"], 0],
          ]
        : Array.from({ length: 5 }, (_, index) => {
            const activity = unit.activities[index % unit.activities.length];
            return [
              `Which skill is part of ${unit.title}?`,
              [activity, "Delete the project", "Turn off the computer"],
              0,
            ];
          });
  return fallbackQuestions.map(([prompt, answers, correct]) => ({ prompt, answers, correct }));
}

function getChallengeQuestions(unit) {
  if (unit.questions?.length > 5) {
    return getStageItems(unit.questions).map(([prompt, answers, correct]) => ({
      prompt,
      answers,
      correct,
    }));
  }

  if (unit.type === "mouse-quest" && unit.tasks?.length) {
    const actions = ["Click once", "Double-click", "Right-click and choose the menu action", "Scroll down, then click"];
    const actionIndex = { single: 0, double: 1, context: 2, scroll: 3 };
    return getStageItems(unit.tasks).map((task) => {
      const correct = actionIndex[task[1]];
      const answers = [...actions];
      if (task[1] === "context") answers[correct] = `Right-click, then choose ${task[2]}`;
      if (task[1] === "scroll") answers[correct] = `Scroll down, then click ${task[2]}`;
      return { prompt: task[0], answers, correct };
    });
  }

  if (unit.type === "drag" && unit.dragItems?.length) {
    const folders = ["Characters", "Pictures", "Sounds", "Stories"];
    return getStageItems(unit.dragItems).flatMap((item) => [
      {
        prompt: `Challenge: where should ${item[1]} go?`,
        answers: folders,
        correct: folders.indexOf(item[2]),
      },
      {
        prompt: `What is the best way to file ${item[1]}?`,
        answers: ["Move it into its matching folder", "Rename the desktop", "Close the project"],
        correct: 0,
      },
    ]);
  }

  if (unit.type === "word" && unit.words?.length) {
    return getStageItems(unit.words).map((word) => {
      const correctAnswer = word.length;
      const answers = [...new Set([correctAnswer, Math.max(1, correctAnswer - 1), correctAnswer + 1, correctAnswer + 2])]
        .slice(0, 3)
        .map(String);
      return {
        prompt: `Challenge: count every character in “${word}”, including spaces and punctuation.`,
        answers,
        correct: answers.indexOf(String(correctAnswer)),
      };
    });
  }

  if (unit.type === "keys" && unit.targets?.length) {
    const numericTargets = unit.targets.every((key) => /^\d$/.test(key));
    if (numericTargets) {
      return [
        { prompt: "A passcode 104 changes if 014 is used. Which property differs?", answers: ["Digit order", "Key size", "Screen color"], correct: 0 },
        { prompt: "Which key combination could require a modifier plus a number?", answers: ["Shift + 1", "A + S", "F + J"], correct: 0 },
        { prompt: "What is the decimal difference between 8 and 3?", answers: ["5", "11", "3"], correct: 0 },
        { prompt: "On a US keyboard, Shift + ; produces…", answers: ["Colon (:)", "Semicolon (;)", "A number"], correct: 0 },
        { prompt: "Which digit is on neither side of 5 as an immediate neighbor?", answers: ["8", "4", "6"], correct: 0 },
        { prompt: "Which pair sums to 10?", answers: ["4 and 6", "3 and 8", "5 and 6"], correct: 0 },
        { prompt: "Which row should contain 5 on a standard keyboard?", answers: ["Number row", "Main letter home row", "Spacebar"], correct: 0 },
        { prompt: "Which sequence is ascending?", answers: ["2, 4, 6", "6, 4, 2", "3, 9, 1"], correct: 0 },
        { prompt: "If 0 means none, 10 means…", answers: ["A complete set of ten plus none", "A letter", "A punctuation mark"], correct: 0 },
        { prompt: "Which of these is a symbol pair?", answers: ["; and :", "1 and 2", "A and B"], correct: 0 },
      ];
    }
    return [
      { prompt: "You need to use A and ; in one shortcut-free phrase. Which hands do the work?", answers: ["One left, one right", "Both left", "Both right"], correct: 0 },
      { prompt: "F and J have touch bumps. What should you do when reaching the home position?", answers: ["Find both anchors, then place the remaining fingers", "Look for every key", "Start from the top number row"], correct: 0 },
      { prompt: "Which finger is the exception to the rule that index fingers handle F and J?", answers: ["Neither; F and J normally use index fingers", "Every finger also handles F", "Thumbs handle J"], correct: 0 },
      { prompt: "K and L are on the right; how are they normally assigned?", answers: ["Middle then ring fingers", "Index then pinky", "Ring then index"], correct: 0 },
      { prompt: "Why might a touch typist keep wrists off the keyboard edge?", answers: ["To preserve a relaxed, repeatable position", "To make every key harder", "To remove the home row"], correct: 0 },
      { prompt: "Which key is shifted to make a colon?", answers: [";", "L", "S"], correct: 0 },
      { prompt: "A user types ASDF but wants JKL;. What changed?", answers: ["The hand used", "The keyboard row", "The number pad"], correct: 0 },
      { prompt: "S and L are in which finger family on the standard row?", answers: ["Ring fingers", "Index fingers", "Thumbs"], correct: 0 },
      { prompt: "Which home-row sequence is correctly grouped left to right?", answers: ["A, S, D, F", "F, D, S, A", "J, K, L, ;"], correct: 0 },
      { prompt: "Which statement makes touch typing less efficient?", answers: ["Every key is found by looking down each time", "Hands return to anchors", "Finger groups have set ranges"], correct: 0 },
    ];
  }

  if (unit.type === "order" && unit.items?.length > 1) {
    const questions = [];
    for (let index = unit.items.length - 1; index > 0; index -= 1) {
      const correctAnswer = unit.items[index - 1];
      questions.push({
        prompt: `Working backward, what comes before “${unit.items[index]}”?`,
        answers: [correctAnswer, ...unit.items.filter((_, candidateIndex) => candidateIndex !== index - 1).slice(0, 2)],
        correct: 0,
      });
    }
    questions.push({
      prompt: "Working backward, which step is the beginning?",
      answers: [unit.items[0], ...unit.items.slice(1, 3)],
      correct: 0,
    });
    questions.push({
      prompt: "Which step is the final one in the forward plan?",
      answers: [unit.items.at(-1), ...unit.items.slice(0, 2)],
      correct: 0,
    });
    return questions;
  }

  if (unit.type === "memory") {
    return [
      { prompt: "A loop repeats a 4-step pattern. What should happen on the next repeat?", answers: ["The same 4 steps run again", "The steps run backward", "The pattern ends after one step"], correct: 0 },
      { prompt: "One action is missing from a repeating pattern. What should you check first?", answers: ["The sequence of steps", "The folder name", "The screen color"], correct: 0 },
      { prompt: "How can you make a repeated pattern longer?", answers: ["Add steps to the sequence", "Remove the repeat", "Rename the character"], correct: 0 },
      { prompt: "When checking a loop, what matters?", answers: ["The order and number of repeats", "The desktop wallpaper", "The file icon"], correct: 0 },
      { prompt: "A pattern changes after each turn. What should you do?", answers: ["Compare each turn with the original sequence", "Click buttons at random", "Stop checking the order"], correct: 0 },
      { prompt: "A 3-step sequence repeats twice. How many total steps do you watch?", answers: ["6", "5", "3"], correct: 0 },
      { prompt: "The pattern is A, B, C, A, B, __. What comes next?", answers: ["C", "A", "B"], correct: 0 },
      { prompt: "A repeat count is too high. What is likely to happen?", answers: ["The actions run too many times", "The computer turns off", "The character changes"], correct: 0 },
      { prompt: "How do you check whether a loop has the right number of repeats?", answers: ["Count each completed cycle", "Rename the project", "Change the screen"], correct: 0 },
      { prompt: "Why should repeated steps stay in the same order?", answers: ["So the pattern behaves as planned", "So the folder opens", "So the keyboard lights up"], correct: 0 },
    ];
  }

  if (unit.type === "target") {
    return [
      { prompt: "A moving target is small. What is the best next action?", answers: ["Steady the pointer, aim, then click", "Click somewhere else quickly", "Scroll the page"], correct: 0 },
      { prompt: "You missed a target. How do you recover?", answers: ["Re-aim and try again", "Close the activity", "Change the file name"], correct: 0 },
      { prompt: "The character's signal lights up. What should you do?", answers: ["Click the character", "Open a folder", "Type its name"], correct: 0 },
      { prompt: "How do you improve mouse accuracy?", answers: ["Move carefully and click the target", "Move the pointer away", "Press a keyboard shortcut"], correct: 0 },
      { prompt: "What should you track while aiming?", answers: ["The target's current position", "The folder list", "The keyboard row"], correct: 0 },
      { prompt: "The target moves to the left. Where should you aim?", answers: ["At its new position", "At its previous position", "At the timer"], correct: 0 },
      { prompt: "How should you respond after a successful click?", answers: ["Find and aim at the next target", "Close the game", "Rename the target"], correct: 0 },
      { prompt: "What makes a moving target harder to hit?", answers: ["Its position changes", "Its file name", "Its folder color"], correct: 0 },
      { prompt: "Which movement helps you click accurately?", answers: ["Small, controlled pointer movements", "Fast random movements", "Scrolling the page"], correct: 0 },
      { prompt: "What should you focus on before clicking?", answers: ["The target's location", "The page footer", "The keyboard shortcut"], correct: 0 },
    ];
  }

  if (unit.type === "draw") {
    return [
      { prompt: "Challenge: how do you place a stamp precisely?", answers: ["Choose a color, then click the canvas spot", "Scroll away from the canvas", "Open a file menu"], correct: 0 },
      { prompt: "How can you make a badge pattern?", answers: ["Place stamps in a planned order", "Click only outside the canvas", "Rename the paint colors"], correct: 0 },
      { prompt: "What changes when you select another swatch?", answers: ["The color of your next stamp", "The canvas size", "The keyboard layout"], correct: 0 },
      { prompt: "Where should a stamp appear?", answers: ["At the point you click on the canvas", "In the file menu", "On the keyboard"], correct: 0 },
      { prompt: "How can you make your design more varied?", answers: ["Use different colors and positions", "Use one spot only", "Hide the canvas"], correct: 0 },
      { prompt: "You want two stamps to overlap. Where should the second click go?", answers: ["Near the first stamp", "In the file menu", "Outside the canvas"], correct: 0 },
      { prompt: "How do you change the color of the next stamp?", answers: ["Select another swatch", "Click the timer", "Rename the canvas"], correct: 0 },
      { prompt: "What helps make a balanced badge?", answers: ["Spread stamps across the canvas", "Put every stamp off the canvas", "Use the same spot only"], correct: 0 },
      { prompt: "How do you add a second color to a design?", answers: ["Choose another color, then stamp", "Close the palette", "Scroll the page"], correct: 0 },
      { prompt: "What should you do to place a stamp in a chosen spot?", answers: ["Click that location on the canvas", "Press a random key", "Open a folder"], correct: 0 },
    ];
  }

  return getReviewQuestions(unit).map((question) => ({
    ...question,
    prompt: `Challenge scenario: ${question.prompt}`,
  }));
}

function shuffleAnswers(answers, correctIndex) {
  const shuffled = answers.map((answer, index) => ({
    answer,
    isCorrect: index === correctIndex,
  }));
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return {
    answers: shuffled.map((entry) => entry.answer),
    correct: shuffled.findIndex((entry) => entry.isCorrect),
  };
}

function formatTime(seconds) {
  seconds = Math.max(0, Number(seconds) || 0);
  return seconds >= 60
    ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
    : `${seconds}s`;
}

function setGameControlState() {
  let playLabel;
  if (gamePaused) {
    playLabel = "▶ Resume";
  } else if (gameRunning) {
    playLabel = "↻ Restart";
  } else if (levelFinished) {
    playLabel = gameEndReason === "out-of-lives" ? "↻ Retry" : "▶ Play again";
  } else {
    playLabel = "▶ Start game";
  }
  gamePlayButton.textContent = playLabel;
  const scenePlayButton = gameBox.querySelector(".scene-play-button");
  if (scenePlayButton) scenePlayButton.textContent = playLabel;
  gamePauseButton.disabled = !gameRunning;
  gameFinishButton.disabled = !gameRunning && !gamePaused;
  const hasNextUnit = currentUnit !== null && currentUnit < units.length - 1;
  if (currentStage < 2 && isStageComplete(currentUnit, currentStage)) {
    gameNextButton.disabled = false;
    gameNextButton.hidden = false;
    gameNextButton.textContent = currentStage === 0 ? "Start Challenge →" : "Start Final Quiz →";
  } else if (currentStage === 2 && isUnitComplete(currentUnit)) {
    gameNextButton.disabled = !hasNextUnit;
    gameNextButton.hidden = false;
    gameNextButton.textContent = hasNextUnit ? "Next level →" : "All levels complete ✓";
  } else {
    gameNextButton.disabled = true;
    gameNextButton.hidden = true;
  }
}

function stopCountdown() {
  window.clearInterval(countdownTimer);
  countdownTimer = null;
}

function endCurrentGame(message, reason = "finished") {
  if (levelFinished) return;
  if (reason === "out-of-lives" && livesRemaining !== 0) return;
  stopCountdown();
  remainingSeconds = Math.max(0, remainingSeconds);
  gameTimeLeft.textContent = formatTime(remainingSeconds);
  if (reason === "time-up") {
    if (units[currentUnit]?.type === "keys" && currentStage === 1) {
      const requiredCatches = keyboardSpawnedDrops > 0
        ? Math.ceil(keyboardSpawnedDrops * 0.7)
        : 0;
      if (requiredCatches > 0 && keyboardCaughtDrops >= requiredCatches) {
        passCurrentLevel();
        gameFeedback.textContent =
          `Time is up! Challenge passed: ${keyboardCaughtDrops} of ${keyboardSpawnedDrops} letters caught (70% pass mark).`;
        gameFeedback.className = "game-feedback success";
        setGameControlState();
        return;
      }
      levelFinished = true;
      levelPassed = false;
      gameEndReason = "quiz-failed";
      gameRunning = false;
      gamePaused = false;
      stopCurrentGame();
      gamePanel.classList.remove("paused", "playing");
      showGameOverlay(
        "Challenge failed — time is up!",
        `You caught ${keyboardCaughtDrops} of ${keyboardSpawnedDrops} letters. The 70% pass mark is ${requiredCatches}. Press Retry to retake.`,
        "⏳",
        "↻ Retake"
      );
      gameFeedback.textContent =
        `Challenge failed: ${keyboardCaughtDrops} of ${keyboardSpawnedDrops} letters caught (70% required).`;
      gameFeedback.className = "game-feedback error";
      setGameControlState();
      return;
    }
    if (currentStage === 1) {
      if (isTimedQuestionStage()) {
        const unit = units[currentUnit];
        const questionTotal = getQuizQuestionTotal(unit, currentStage);
        const requiredCorrect = Math.ceil(questionTotal * 0.7);
        if (questionTotal > 0 && currentScore >= requiredCorrect) {
          passCurrentLevel();
          gameFeedback.textContent =
            `Time is up! Challenge passed: ${currentScore} of ${questionTotal} correct (70% pass mark).`;
          gameFeedback.className = "game-feedback success";
          setGameControlState();
          return;
        }
        failQuizAttempt(
          `Time ran out. You got ${currentScore} of ${questionTotal} correct; ${requiredCorrect} is required for the 70% pass mark.`
        );
        return;
      }
      if (currentScore >= currentGoal) {
        passCurrentLevel();
        gameFeedback.textContent = `Time is up! Challenge passed with ${currentScore} / ${currentGoal} points.`;
        gameFeedback.className = "game-feedback success";
        setGameControlState();
        return;
      }
      levelFinished = true;
      levelPassed = false;
      gameEndReason = "quiz-failed";
      gameRunning = false;
      gamePaused = false;
      stopCurrentGame();
      gamePanel.classList.remove("paused", "playing");
      showGameOverlay(
        "Challenge failed — time is up!",
        `You scored ${currentScore} / ${currentGoal}. Press Retry to retake this attempt.`,
        "⏳",
        "↻ Retake"
      );
      gameFeedback.textContent = `Challenge failed: ${currentScore} / ${currentGoal}. Retake required.`;
      gameFeedback.className = "game-feedback error";
      setGameControlState();
      return;
    }
    if (isTimedQuestionStage()) {
      const unit = units[currentUnit];
      const questionTotal = getQuizQuestionTotal(unit, currentStage);
      const requiredCorrect = Math.ceil(questionTotal * 0.7);
      if (questionTotal > 0 && currentScore >= requiredCorrect) {
        passCurrentLevel();
        gameFeedback.textContent =
          currentStage === 2
            ? `Time is up! Quiz passed: ${currentScore} of ${questionTotal} correct (70% pass mark).`
            : `Time is up! Challenge passed: ${currentScore} of ${questionTotal} correct (70% pass mark).`;
        gameFeedback.className = "game-feedback success";
        setGameControlState();
        return;
      }
      failQuizAttempt(
        currentStage === 2
          ? `Time ran out. You got ${currentScore} of ${questionTotal} correct; ${requiredCorrect} is required for the 70% pass mark.`
          : "The timer ran out. Press Retry to retake this attempt."
      );
      return;
    }
    gameRunning = false;
    gamePaused = false;
    stopCurrentGame();
    gameBox.inert = true;
    gamePanel.classList.remove("paused", "playing");
    passCurrentLevel();
    gameFeedback.textContent = `Time is up! Stage complete with ${currentScore} points.`;
    gameFeedback.className = "game-feedback success";
    setGameControlState();
    return;
  }
  levelFinished = true;
  gameEndReason = reason;
  gameRunning = false;
  gamePaused = false;
  stopCurrentGame();
  gameBox.inert = true;
  gamePanel.classList.remove("paused");
  gamePanel.classList.remove("playing");
  const quizAttempt = isTimedQuestionStage();
  const overlayTitle = levelPassed
    ? "Level passed!"
    : quizAttempt
      ? currentStage === 2 ? "Quiz failed!" : "Challenge failed!"
      : reason === "out-of-lives" ? "Out of lives!" : "Game over!";
  const overlayMessage = levelPassed
    ? "Choose Next level, or retry this one."
    : quizAttempt
      ? "You ran out of lives. Press Retake to try this attempt again."
    : reason === "out-of-lives"
      ? "Tap Retry to try this level again."
      : "Press Play again to give it another go.";
  showGameOverlay(
    overlayTitle,
    overlayMessage,
    quizAttempt ? "❌" : "🎮",
    quizAttempt || reason === "out-of-lives" ? "↻ Retake" : "▶ Play again"
  );
  gameFeedback.textContent = message;
  gameFeedback.className = "game-feedback";
  setGameControlState();
}

function showGameOverlay(title, message, emoji = "🎮", playLabel = "▶ Start game") {
  gameBox.inert = false;
  const overlay = document.createElement("div");
  overlay.className = "game-overlay";
  overlay.innerHTML =
    `<span class="game-overlay-emoji" aria-hidden="true">${emoji}</span>` +
    `<strong>${title}</strong><span>${message}</span>`;
  const playButton = document.createElement("button");
  playButton.type = "button";
  playButton.className = "scene-play-button";
  playButton.textContent = playLabel;
  playButton.addEventListener("click", () => {
    const isFinishedAction =
      playLabel.startsWith("✓") ||
      playLabel === "▶ Continue" ||
      playLabel === "Close";
    if (isFinishedAction) {
      hideGameOverlay();
      gameBox.inert = true;
      return;
    }
    gamePlayButton.click();
  });
  overlay.appendChild(playButton);
  gameBox.appendChild(overlay);
}

function hideCelebration() {
  window.clearTimeout(celebrationTimer);
  celebrationTimer = null;
  gameBox.querySelector(".game-celebration")?.remove();
}

function showCelebration(title, message, emoji) {
  hideCelebration();
  const celebration = document.createElement("div");
  celebration.className = "game-celebration";
  celebration.setAttribute("role", "status");
  const sparks = document.createElement("div");
  sparks.className = "celebration-sparks";
  sparks.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 10; index += 1) {
    const spark = document.createElement("span");
    spark.className = "celebration-spark";
    spark.style.setProperty("--spark-x", `${8 + ((index * 37) % 84)}%`);
    spark.style.setProperty("--spark-y", `${12 + ((index * 29) % 76)}%`);
    spark.style.setProperty("--spark-delay", `${(index % 4) * 55}ms`);
    sparks.appendChild(spark);
  }
  const icon = document.createElement("span");
  icon.className = "game-celebration-emoji";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = emoji;
  const headline = document.createElement("strong");
  headline.textContent = title;
  const detail = document.createElement("span");
  detail.textContent = message;
  celebration.append(sparks, icon, headline, detail);
  gameBox.appendChild(celebration);
  celebrationTimer = window.setTimeout(hideCelebration, 2200);
}

function hideGameOverlay() {
  gameBox.querySelector(".game-overlay")?.remove();
}

function startCurrentGame() {
  if (currentUnit === null || gameRunning || levelFinished) return;
  gameRunning = true;
  gamePaused = false;
  gameBox.inert = false;
  gamePanel.classList.remove("paused");
  gamePanel.classList.add("playing");
  hideGameOverlay();
  setGameControlState();
  currentGameStart?.();
  startCountdown();
}

function updateLives() {
  activeGameLives.textContent = Array.from(
    { length: maxLives },
    (_, index) => index < livesRemaining ? "♥" : "♡"
  ).join(" ");
  activeGameLives.setAttribute(
    "aria-label",
    `${livesRemaining} ${livesRemaining === 1 ? "life" : "lives"} remaining`
  );
}

function loseLife(message) {
  if (!gameRunning || levelFinished) return;
  livesRemaining = Math.max(0, livesRemaining - 1);
  updateLives();
  if (livesRemaining === 0) {
    endCurrentGame(
      `Out of lives! You scored ${currentScore} / ${currentGoal}. Press Retry to try again.`,
      "out-of-lives"
    );
    return;
  }
  gameFeedback.textContent = `${message} ${livesRemaining} lives left.`;
  gameFeedback.className = "game-feedback error";
}

function startCountdown() {
  stopCountdown();
  remainingSeconds = Math.max(0, Number(remainingSeconds) || 0);
  if (remainingSeconds === 0) {
    gameTimeLeft.textContent = "0s";
    endCurrentGame(`Time is up! You scored ${currentScore} / ${currentGoal}. Press Play again to try again.`, "time-up");
    return;
  }
  gameTimeLeft.textContent = formatTime(remainingSeconds);
  countdownTimer = window.setInterval(() => {
    if (!gameRunning) return;
    remainingSeconds = Math.max(0, remainingSeconds - 1);
    gameTimeLeft.textContent = formatTime(remainingSeconds);
    if (remainingSeconds === 0) {
      stopCountdown();
      endCurrentGame(`Time is up! You scored ${currentScore} / ${currentGoal}. Press Play again to try again.`, "time-up");
    }
  }, 1000);
}

function isUnitComplete(unitIndex) {
  return completedUnits.includes(unitIndex);
}

function getCompletedStages(unitIndex) {
  return Array.isArray(stageProgress[unitIndex]) ? stageProgress[unitIndex] : [];
}

function isStageComplete(unitIndex, stageIndex) {
  return getCompletedStages(unitIndex).includes(stageIndex);
}

function isStageUnlocked(unitIndex, stageIndex) {
  if (!isUnitUnlocked(unitIndex)) return false;
  if (stageIndex === 0) return true;
  return isStageComplete(unitIndex, stageIndex - 1);
}

function saveStageProgress() {
  try {
    localStorage.setItem(stageProgressKey, JSON.stringify(stageProgress));
  } catch (error) {
    console.error("Could not save Foundations stage progress.", error);
  }
}

function completeCurrentStage(isNewBest = false) {
  if (currentUnit === null) return;
  if (!isStageComplete(currentUnit, currentStage)) {
    const stages = getCompletedStages(currentUnit);
    stageProgress[currentUnit] = [...new Set([...stages, currentStage])];
    saveStageProgress();

    if (currentStage < 2) {
      showCelebration(
        currentStage === 0 ? "Practice complete!" : "Challenge complete!",
        currentStage === 0
          ? "Now try the Challenge stage."
          : "Your final quiz is ready.",
        currentStage === 0 ? "🌟" : "⚡"
      );
    } else if (!isUnitComplete(currentUnit)) {
      completedUnits.push(currentUnit);
      try {
        localStorage.setItem(progressKey, JSON.stringify(completedUnits));
      } catch (error) {
        console.error("Could not save Foundations progress.", error);
      }
      showCelebration(
        "Level passed!",
        "Practice, challenge and final quiz passed.",
        "🎉"
      );
    }
  }
  levelPassed = currentStage === 2 || isUnitComplete(currentUnit);
  gameRunning = false;
  gamePaused = false;
  levelFinished = true;
  gameEndReason = "stage-complete";
  stopCurrentGame();
  gameBox.inert = true;
  gamePanel.classList.remove("playing", "paused");
  renderRoadmap();
  renderPracticeStages();
  showGameOverlay(
    currentStage === 2 ? "Quiz passed!" : `${currentStage === 0 ? "Practice" : "Challenge"} complete!`,
    currentStage === 2
      ? "You passed this level. Choose Next level when you're ready."
      : currentStage === 0
        ? "The harder Challenge is ready."
        : "Your final quiz is ready.",
    currentStage === 2 ? "🎉" : "⭐",
    currentStage === 2 ? "✓ Quiz passed" : "▶ Continue"
  );
  setGameControlState();
}

function isUnitUnlocked(unitIndex) {
  return unitIndex === 0 || isUnitComplete(unitIndex - 1);
}

function firstAvailableUnit() {
  return units.findIndex((_, index) => !isUnitComplete(index));
}

function renderRoadmap() {
  roadmapGrid.replaceChildren();
  const completeCount = units.filter((_, index) => isUnitComplete(index)).length;
  document.getElementById("unitsDone").textContent = completeCount;
  document.getElementById("unitTotal").textContent = units.length;
  document.getElementById("roadmapTitle").textContent = `${units.length} games. One level at a time.`;
  document.querySelector(".badge-ring").setAttribute(
    "aria-label",
    `${completeCount} of ${units.length} games complete`
  );
  ["typing", "mouse", "computer"].forEach((category) => {
    const categoryCount = completedUnits.filter(
      (index) => units[index].category === category
    ).length;
    document.getElementById(`${category}Stars`).textContent = `${categoryCount} ★`;
  });

  units.forEach((unit, index) => {
    const unlocked = isUnitUnlocked(index);
    const complete = isUnitComplete(index);
    const stages = getCompletedStages(index);
    const card = document.createElement("article");
    card.className = `roadmap-card${unlocked ? "" : " locked"}${complete ? " complete" : ""}`;
    card.innerHTML =
      `<span class="week">Level ${index + 1}</span>` +
      `<h3>${unit.title}</h3>` +
      `<ul>${unit.activities.map((activity) => `<li>${activity}</li>`).join("")}</ul>` +
      `<div class="roadmap-stages" aria-label="Three practice stages">${["Practice", "Challenge", "Quiz"].map((name, stageIndex) =>
        `<span class="${complete || stages.includes(stageIndex) ? "complete" : ""}${stageIndex === 0 && unlocked ? " ready" : ""}">${stageIndex + 1}. ${name}</span>`
      ).join("")}</div>` +
      `<p class="roadmap-game">🎮 ${unit.game}</p>` +
      `<span class="hours">${complete ? "Passed ✓" : unlocked ? "Ready to play" : "🔒 Pass the game before this one"}</span>` +
      `<button class="roadmap-play" type="button" ${unlocked ? "" : "disabled"}>${complete ? "Replay game" : unlocked ? "Play game →" : "Locked"}</button>`;
    card.querySelector(".roadmap-play").addEventListener("click", () => {
      if (unlocked) {
        loadUnit(index);
        document.getElementById("practiceStation").scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
    roadmapGrid.appendChild(card);
  });
}

function stopCurrentGame() {
  stopCountdown();
  if (currentKeyHandler) {
    document.removeEventListener("keydown", currentKeyHandler);
    currentKeyHandler = null;
  }
}

function renderPracticeStages() {
  if (currentUnit === null) return;
  document.querySelectorAll("#practiceStages button").forEach((button) => {
    const stageIndex = Number(button.dataset.stage);
    const complete = isStageComplete(currentUnit, stageIndex);
    const active = stageIndex === currentStage;
    button.classList.toggle("complete", complete);
    button.classList.toggle("active", active);
    button.disabled = !isStageUnlocked(currentUnit, stageIndex);
    button.setAttribute("aria-current", active ? "step" : "false");
  });
}

function loadUnit(unitIndex, stageIndex = null) {
  if (!isUnitUnlocked(unitIndex)) return;
  stopCurrentGame();
  hideCelebration();
  currentUnit = unitIndex;
  if (stageIndex === null) {
    const completed = getCompletedStages(unitIndex);
    stageIndex = [0, 1, 2].find((stage) => !completed.includes(stage)) ?? 0;
  }
  if (!isStageUnlocked(unitIndex, stageIndex)) return;
  currentStage = stageIndex;
  currentScore = 0;
  currentGoal = getCurrentGoal(units[currentUnit]);
  livesRemaining = currentStage === 1
    ? Math.max(1, difficultySettings[getEffectiveDifficulty()].lives - 1)
    : difficultySettings[getEffectiveDifficulty()].lives;
  levelFinished = false;
  highScoreCelebrated = false;
  gameEndReason = "";
  levelPassed = isUnitComplete(currentUnit);
  gameRunning = false;
  gamePaused = false;
  currentGameStart = null;
  currentGamePause = null;
  currentGameResume = null;
  orderIndex = 0;
  quizIndex = 0;
  memoryInput = [];
  remainingSeconds = Math.max(0, Number(gameTimerSelect.value) || 0);

  const unit = units[currentUnit];
  const stageNames = ["Practice", "Challenge", "Final Quiz"];
  document.getElementById("activeGameTitle").textContent =
    `${stageNames[currentStage]}: ${unit.game}`;
  const activeGameType = document.getElementById("activeGameType");
  activeGameType.className = `game-tag ${unit.category}`;
  activeGameType.textContent = currentStage === 1
    ? currentUnit === 0 ? "INTERACTIVE CHALLENGE" : "CHALLENGE QUIZ"
    : currentStage === 2
      ? "FINAL QUIZ"
      : unit.type === "keys"
        ? "KEYBOARD ARCADE"
        : unit.type.replaceAll("_", " ").toUpperCase();
  const stageDescriptions = [
    `20-minute guided practice: ${unit.description}`,
    currentUnit === 0
      ? "20-minute interactive challenge: catch 8 targets using new keys at a faster pace."
      : "20-minute challenge: answer new, harder questions about this level.",
    "20-minute final quiz: answer unique review questions covering the whole level.",
  ];
  document.getElementById("activeGameDescription").textContent = stageDescriptions[currentStage];
  document.getElementById("activeGameScore").textContent = `0 / ${currentGoal}`;
  updateLives();
  activeGameBest.textContent = highScores[`${currentUnit}:${gameDifficultySelect.value}`] || 0;
  gameTimeLeft.textContent = formatTime(remainingSeconds);
  gameNextButton.hidden = !levelPassed;
  gameBox.inert = true;
  gamePanel.classList.remove("paused");
  gamePanel.classList.remove("playing");
  gameFeedback.textContent = "";
  gameFeedback.className = "game-feedback";
  renderRoadmap();
  renderPracticeStages();
  drawCurrentGame(unit);
  const gameEmoji = unit.type === "keys" ? "🍓" : unit.type === "quiz" ? "🗝️" : "✨";
  showGameOverlay("Ready to play?", `${unit.game} is waiting. Press Start when you're ready!`, gameEmoji);
  setGameControlState();
}

function updateScore() {
  document.getElementById("activeGameScore").textContent =
    `${currentScore} / ${currentGoal}`;
  const scoreKey = `${currentUnit}:${gameDifficultySelect.value}`;
  const previousBest = Number(highScores[scoreKey]) || 0;
  const isNewBest = currentScore > previousBest;
  if (isNewBest) {
    highScores[scoreKey] = currentScore;
    activeGameBest.textContent = currentScore;
    try {
      localStorage.setItem(highScoresKey, JSON.stringify(highScores));
    } catch (error) {
      console.error("Could not save Foundations high scores.", error);
    }
  }
  return isNewBest;
}

function addPoint(message) {
  if (!gameRunning || levelFinished || currentUnit === null) return;
  currentScore += 1;
  const isNewBest = updateScore() && !highScoreCelebrated;
  if (isNewBest) highScoreCelebrated = true;
  gameFeedback.textContent = message;
  gameFeedback.className = "game-feedback success";

  if (isNewBest) {
    showCelebration("New high score!", `Personal best: ${currentScore} points!`, "🏆");
  }
}

function passCurrentLevel(isNewBest = false) {
  completeCurrentStage(isNewBest);

  gameFeedback.textContent = currentStage === 2
    ? "Quiz passed! This level is fully passed."
    : `Stage ${currentStage + 1} complete! The next stage is unlocked.`;
  gameFeedback.className = "game-feedback success";
}

function makeGameShell(prompt) {
  gameBox.replaceChildren();
  const instruction = document.createElement("p");
  instruction.className = "stage-prompt";
  instruction.textContent = prompt;
  gameBox.appendChild(instruction);
  const board = document.createElement("div");
  board.className = "stage-play-area";
  gameBox.appendChild(board);
  return board;
}

function drawCurrentGame(unit) {
  if (currentStage === 2) {
    drawStageQuiz(unit);
  } else if (currentStage === 1) {
    if (currentUnit === 0) drawKeyboardGame(unit);
    else drawChallengeQuiz(unit);
  } else if (unit.type === "keys") {
    drawKeyboardGame(unit);
  } else if (unit.type === "shortcut") {
    drawShortcutGame(unit);
  } else if (unit.type === "target") {
    drawTargetGame(unit);
  } else if (unit.type === "drag") {
    drawDragGame(unit);
  } else if (unit.type === "mouse-quest") {
    drawMouseQuestGame(unit);
  } else if (unit.type === "quiz") {
    drawQuizGame(unit);
  } else if (unit.type === "word") {
    drawWordGame(unit);
  } else if (unit.type === "order") {
    drawOrderGame(unit);
  } else if (unit.type === "memory") {
    drawMemoryGame();
  } else if (unit.type === "draw") {
    drawBadgeGame();
  }
}

function drawShortcutGame(unit) {
  const questions = getStageItems(unit.questions);
  const board = makeGameShell("Complete keyboard and mouse missions to collect treasure.");
  const activity = document.createElement("div");
  activity.className = "shortcut-activity";
  const header = document.createElement("div");
  header.className = "shortcut-mission-header";
  const missionType = document.createElement("span");
  missionType.className = "shortcut-mission-type";
  const missionCount = document.createElement("span");
  missionCount.className = "shortcut-mission-count";
  const prompt = document.createElement("h4");
  prompt.className = "shortcut-question";
  const visual = document.createElement("div");
  visual.className = "shortcut-visual";
  const controls = document.createElement("div");
  controls.className = "simulation-controls";
  header.append(missionType, missionCount);
  activity.append(header, prompt, visual, controls);
  board.appendChild(activity);

  const completeMission = () => {
    if (!gameRunning || levelFinished) return;
    quizIndex += 1;
    addPoint("Treasure found! Mission complete.");
    if (!levelFinished) renderMission();
  };

  const failMission = (message) => {
    if (!gameRunning || levelFinished) return;
    loseLife(message);
  };

  const makeKey = (letter, handler) => {
    const key = document.createElement("button");
    key.type = "button";
    key.className = "simulation-key";
    key.textContent = letter;
    key.addEventListener("click", handler);
    return key;
  };

  const renderMission = () => {
    const sourceQuestion = questions[quizIndex % questions.length];
    const kind = sourceQuestion[3];
    const correctAnswer = sourceQuestion[1][sourceQuestion[2]];
    missionType.textContent = {
      shortcut: "⌨️ SHORTCUT STATION",
      "top-row": "🔤 TOP-ROW LAB",
      menu: "🗂️ WINDOW EXPLORER",
      mouse: "🖱️ MOUSE MISSION",
      clipboard: "📋 CLIPBOARD WORKBENCH",
    }[kind] || "🎮 TREASURE MISSION";
    missionCount.textContent = `Mission ${(quizIndex % questions.length) + 1} of ${questions.length}`;
    visual.className = `shortcut-visual ${kind}`;
    visual.replaceChildren();
    controls.replaceChildren();
    if (currentKeyHandler) document.removeEventListener("keydown", currentKeyHandler);
    currentKeyHandler = null;

    if (kind === "top-row") {
      const target = /^([A-Z])(?:\b|\s)/.test(correctAnswer) ? correctAnswer.match(/^([A-Z])/)[1] : correctAnswer;
      prompt.textContent = `Top-row lab: find and activate the ${target} key.`;
      const keyboard = document.createElement("div");
      keyboard.className = "simulation-keyboard";
      "QWERTYUIOP".split("").forEach((letter) => {
        const key = makeKey(letter, () => letter === target ? completeMission() : failMission(`${letter} is not the target key.`));
        keyboard.appendChild(key);
      });
      visual.append(document.createTextNode("TOP ROW"), keyboard);
      currentKeyHandler = (event) => {
        if (!gameRunning || levelFinished) return;
        const letter = event.key.toUpperCase();
        if (letter === target) completeMission();
        else if (/^[A-Z]$/.test(letter)) failMission(`${letter} is not the target key.`);
      };
      document.addEventListener("keydown", currentKeyHandler);
    } else if (kind === "menu") {
      const arrowParts = correctAnswer.split("→").map((part) => part.trim());
      const targetMenu = arrowParts[0] || correctAnswer;
      const targetAction = arrowParts[1];
      prompt.textContent = targetAction
        ? `Window explorer: open ${targetMenu}, then choose ${targetAction}.`
        : `Window explorer: open the ${targetMenu} menu.`;
      const windowFrame = document.createElement("div");
      windowFrame.className = "simulation-window";
      const menuBar = document.createElement("div");
      menuBar.className = "simulation-menu-bar";
      ["File", "Edit", "View", "Help"].forEach((menuName) => {
        const menuButton = document.createElement("button");
        menuButton.type = "button";
        menuButton.textContent = menuName;
        menuButton.addEventListener("click", () => {
          if (menuName !== targetMenu) {
            failMission(`${menuName} is not the menu this mission needs.`);
            return;
          }
          const existing = windowFrame.querySelector(".simulation-menu-dropdown");
          existing?.remove();
          if (!targetAction) {
            completeMission();
            return;
          }
          const dropdown = document.createElement("div");
          dropdown.className = "simulation-menu-dropdown";
          [targetAction, "Cancel"].forEach((action) => {
            const actionButton = document.createElement("button");
            actionButton.type = "button";
            actionButton.textContent = action;
            actionButton.addEventListener("click", () => action === targetAction
              ? completeMission()
              : failMission("Choose the action named in the mission."));
            dropdown.appendChild(actionButton);
          });
          windowFrame.appendChild(dropdown);
        });
        menuBar.appendChild(menuButton);
      });
      windowFrame.append(menuBar, Object.assign(document.createElement("div"), { className: "simulation-window-page", textContent: "My Project" }));
      visual.appendChild(windowFrame);
    } else if (kind === "mouse") {
      const text = sourceQuestion[0];
      if (/double-click/i.test(text)) {
        prompt.textContent = "Desktop mission: open the project by double-clicking the file.";
        const file = document.createElement("button");
        file.type = "button";
        file.className = "simulation-desktop-file";
        file.innerHTML = "<span>📁</span><strong>My Project</strong>";
        file.addEventListener("dblclick", completeMission);
        file.addEventListener("click", () => failMission("That is a double-click mission. Try two quick clicks."));
        visual.appendChild(file);
      } else if (/drag across/i.test(text)) {
        prompt.textContent = "Desktop mission: drag across the sentence to select it.";
        const sentence = document.createElement("div");
        sentence.className = "simulation-draggable-text";
        sentence.textContent = "My robot story";
        let dragging = false;
        sentence.addEventListener("pointerdown", () => { dragging = true; sentence.classList.add("selected"); });
        sentence.addEventListener("pointerup", () => {
          if (dragging) completeMission();
          dragging = false;
        });
        visual.appendChild(sentence);
      } else {
        prompt.textContent = "Desktop mission: click once to select the project file.";
        const file = document.createElement("button");
        file.type = "button";
        file.className = "simulation-desktop-file";
        file.innerHTML = "<span>📄</span><strong>Project file</strong>";
        file.addEventListener("click", completeMission);
        visual.appendChild(file);
      }
    } else if (kind === "clipboard") {
      prompt.textContent = "Clipboard workbench: select the text, copy it, then paste it into the destination.";
      visual.innerHTML = "<div class=\"clipboard-source\">Selected text: <strong>Moon mission</strong></div><div class=\"clipboard-destination\">Drop zone</div>";
      let copied = false;
      const copyButton = document.createElement("button");
      copyButton.type = "button";
      copyButton.textContent = "📋 Copy";
      copyButton.addEventListener("click", () => {
        copied = true;
        visual.querySelector(".clipboard-source")?.classList.add("copied");
        prompt.textContent = "Copied! Now paste it into the destination.";
      });
      const pasteButton = document.createElement("button");
      pasteButton.type = "button";
      pasteButton.textContent = "Paste here";
      pasteButton.addEventListener("click", () => copied ? completeMission() : failMission("Copy the source text before pasting."));
      controls.append(copyButton, pasteButton);
    } else if (kind === "shortcut") {
      const shortcutKey = correctAnswer.match(/([A-Za-z])$/)?.[1]?.toUpperCase();
      const shortcutName = {
        C: "Copy", V: "Paste", S: "Save", Z: "Undo", A: "Select all", X: "Cut",
      }[shortcutKey] || "shortcut";
      prompt.textContent = `Shortcut station: perform ${shortcutName} using Ctrl/Cmd and ${shortcutKey}.`;
      visual.innerHTML = `<div class="shortcut-machine"><span>⌨️</span><strong>${shortcutName} console</strong></div>`;
      const keyButton = makeKey(shortcutKey, () => completeMission());
      keyButton.classList.add("shortcut-key-target");
      controls.append(keyButton);
      currentKeyHandler = (event) => {
        if (!gameRunning || levelFinished) return;
        if ((event.ctrlKey || event.metaKey) && event.key.toUpperCase() === shortcutKey) {
          event.preventDefault();
          completeMission();
        }
      };
      document.addEventListener("keydown", currentKeyHandler);
    }
  };
  renderMission();
}

function drawKeyboardGame(unit) {
  keyboardSpawnedDrops = 0;
  keyboardCaughtDrops = 0;
  const targets = getStageItems(unit.targets);
  const board = makeGameShell(
    currentStage === 1
      ? "Challenge round: catch each falling target using the new home-row keys."
      : "Press the letter on each falling fruit or comet."
  );
  const arena = document.createElement("div");
  arena.className = "letter-rain";
  arena.innerHTML =
    '<div class="rain-cloud" aria-hidden="true">⌨️ &nbsp; CATCH THE LETTER</div>' +
    '<div class="falling-items" id="fallingItems" aria-hidden="true"></div>' +
    '<div class="home-row" aria-hidden="true"></div>';
  const homeRow = arena.querySelector(".home-row");
  const isNumberGame = targets.every((letter) => /^\d$/.test(letter));
  const isWholeKeyboardGame = targets.length > 9 && !isNumberGame;
  if (unit.characters) {
    arena.classList.add("character-rescue-arena");
    arena.querySelector(".rain-cloud").textContent = "🌟 RESCUE YOUR CHARACTER CREW";
  } else if (isNumberGame) {
    arena.querySelector(".rain-cloud").textContent = "🔢 POP THE NUMBER";
  }
  const keyRows = isNumberGame
    ? [["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"]]
    : isWholeKeyboardGame
      ? ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row) => row.split(""))
      : [["A", "S", "D", "F", "G", "H", "J", "K", "L"]];
  const appendKey = (container, letter) => {
    const key = document.createElement("button");
    key.type = "button";
    key.setAttribute("aria-label", `Press ${letter}`);
    key.textContent = letter;
    if (letter === "F" || letter === "J") key.classList.add("bump");
    container.appendChild(key);
  };
  if (isNumberGame || isWholeKeyboardGame) {
    arena.classList.add("full-keyboard-game");
    homeRow.classList.add("full-keyboard");
    keyRows.forEach((letters) => {
      const row = document.createElement("div");
      row.className = "game-key-row";
      letters.forEach((letter) => appendKey(row, letter));
      homeRow.appendChild(row);
    });
  } else {
    keyRows[0].forEach((letter) => appendKey(homeRow, letter));
  }
  board.appendChild(arena);
  const fallingItems = arena.querySelector("#fallingItems");
  const fruitCount = isNumberGame ? 1 : difficultySettings[getEffectiveDifficulty()].fruitCount;
  const spawn = () => {
    if (!gameRunning || levelFinished) return;
    keyboardSpawnedDrops += 1;
    const token = document.createElement("div");
    const letter = targets[Math.floor(Math.random() * targets.length)];
    const pictures = unit.characters || unit.icons;
    const icon = pictures[Math.floor(Math.random() * pictures.length)];
    token.className = unit.characters ? "falling-fruit falling-character" : "falling-fruit";
    token.dataset.letter = letter;
    token.style.setProperty("--fruit-x", `${4 + Math.random() * 82}%`);
    token.style.setProperty(
      "--fall-time",
      `${difficultySettings[getEffectiveDifficulty()].fallTime}s`
    );
    token.innerHTML =
      `<span class="fruit-icon" aria-hidden="true">${icon}</span>` +
      `<span class="fruit-key">${letter}</span>`;
    token.addEventListener("animationend", (event) => {
      if (
        event.animationName !== "fruit-fall" ||
        token.dataset.caught === "true" ||
        !token.isConnected ||
        !gameRunning ||
        levelFinished
      ) return;
      token.remove();
      if (token.dataset.wrongAttempt !== "true") {
        loseLife(isNumberGame ? "A number got away." : "A fruit got away.");
      }
      if (!levelFinished) spawn();
    }, { once: true });
    fallingItems.appendChild(token);
  };
  currentGameStart = () => {
    for (let index = 0; index < fruitCount; index += 1) spawn();
  };
  const onLetter = (letter) => {
    if (!gameRunning || levelFinished) return;
    const pressedKey = [...homeRow.querySelectorAll("button")].find((key) => key.textContent === letter);
    if (pressedKey) {
      pressedKey.classList.add("key-hit");
      window.setTimeout(() => pressedKey.classList.remove("key-hit"), 180);
    }
    const matchingToken = [...fallingItems.children]
      .find((token) => token.dataset.letter === letter && token.dataset.caught !== "true");
    if (!matchingToken) {
      if (!pressedKey) return;
      const missedToken = [...fallingItems.children]
        .find((token) => token.dataset.caught !== "true");
      if (!missedToken) return;
      if (isNumberGame) {
        if (missedToken.dataset.wrongAttempt !== "true") {
          missedToken.dataset.wrongAttempt = "true";
          loseLife(`Wrong number. Press ${missedToken.dataset.letter}.`);
        } else {
          gameFeedback.textContent = `Wrong number. Press ${missedToken.dataset.letter}.`;
          gameFeedback.className = "game-feedback error";
        }
        return;
      }
      missedToken.remove();
      loseLife(`Wrong letter. Press ${missedToken.dataset.letter}.`);
      if (!levelFinished) spawn();
      return;
    }
    const icon = matchingToken.querySelector(".fruit-icon").textContent;
    matchingToken.dataset.caught = "true";
    matchingToken.classList.add("caught");
    window.setTimeout(() => matchingToken.remove(), 150);
    keyboardCaughtDrops += 1;
    addPoint(unit.characters ? `${icon} rescued! Nice typing!` : `${icon} Great catch!`);
    if (!levelFinished) spawn();
  };
  homeRow.querySelectorAll("button").forEach((key) => {
    key.addEventListener("click", () => onLetter(key.textContent));
  });
  currentKeyHandler = (event) => {
    if (event.repeat) return;
    onLetter(event.key.toUpperCase());
  };
  document.addEventListener("keydown", currentKeyHandler);
}

function drawTargetGame(unit) {
  const isAimGame = unit.title === "Mouse accuracy";
  const board = makeGameShell(
    isAimGame
      ? `Aim and click ${currentGoal} moving targets to complete this stage.`
      : `Click the character ${currentGoal} times to complete this stage.`
  );
  const arena = document.createElement("div");
  arena.className = "unit-target-arena";
  if (isAimGame) {
    arena.classList.add("aiming-arena");
    arena.style.setProperty(
      "--target-drift-time",
      { easy: "2.8s", speed: "2s", hard: "1.5s", advanced: "1.1s" }[getEffectiveDifficulty()]
    );
  }
  const targetSize = { easy: 68, speed: 58, hard: 46, advanced: 36 }[getEffectiveDifficulty()];
  const targetIcons = currentStage === 1
    ? ["💎", "🛰️", "🧩", "🪁", "🔷"]
    : ["🫧", "🎈", "⭐", "🍎", "🦋"];
  let targetIndex = 0;
  const target = document.createElement("button");
  target.type = "button";
  target.className = "unit-target";
  target.textContent = isAimGame ? targetIcons[targetIndex] : "🐸";
  target.style.width = `${targetSize}px`;
  target.style.height = `${targetSize}px`;
  target.setAttribute("aria-label", isAimGame ? "Pop the moving target" : "Tap the character");
  const message = document.createElement("span");
  message.textContent = isAimGame
    ? "Move your pointer and click a bubble!"
    : `${unit.game}: find the character and tap it!`;
  target.addEventListener("click", () => {
    if (!gameRunning || levelFinished) return;
    if (isAimGame) {
      addPoint("Pop! Great aim!");
      target.classList.remove("popped");
      void target.offsetWidth;
      target.classList.add("popped");
      targetIndex = (targetIndex + 1) % targetIcons.length;
      target.textContent = targetIcons[targetIndex];
    } else {
      addPoint("You woke the character!");
    }
    const maxLeft = Math.max(0, arena.clientWidth - targetSize);
    const maxTop = Math.max(0, arena.clientHeight - targetSize);
    target.style.left = `${Math.random() * maxLeft}px`;
    target.style.top = `${Math.random() * maxTop}px`;
  });
  arena.append(target, message);
  board.appendChild(arena);
}

function drawDragGame(unit) {
  const dragItems = getStageItems(unit.dragItems);
  const board = makeGameShell("Drag each project item into its matching folder.");
  const activity = document.createElement("div");
  activity.className = "drag-activity";
  const missionCount = document.createElement("p");
  missionCount.className = "order-progress";
  const instruction = document.createElement("p");
  instruction.className = "drag-instruction";
  const itemShelf = document.createElement("div");
  itemShelf.className = "drag-item-shelf";
  const folders = document.createElement("div");
  folders.className = "drag-folder-grid";
  activity.append(missionCount, instruction, itemShelf, folders);
  board.appendChild(activity);

  const folderNames = ["Characters", "Pictures", "Sounds", "Stories"];
  const folderIcons = { Characters: "🧑‍🎨", Pictures: "🖼️", Sounds: "🎵", Stories: "📚" };
  const renderMission = () => {
    const item = dragItems[quizIndex % dragItems.length];
    missionCount.textContent = `Drop mission ${(quizIndex % dragItems.length) + 1} of ${dragItems.length}`;
    instruction.textContent = `Put ${item[0]} ${item[1]} in the right folder.`;
    itemShelf.replaceChildren();
    folders.replaceChildren();
    let selected = false;

    const itemCard = document.createElement("button");
    itemCard.type = "button";
    itemCard.className = "drag-item-card";
    itemCard.draggable = true;
    itemCard.innerHTML = `<span aria-hidden="true">${item[0]}</span><strong>${item[1]}</strong><small>Pick up or drag me</small>`;
    itemCard.addEventListener("click", () => {
      if (!gameRunning || levelFinished) return;
      selected = true;
      itemCard.classList.add("selected");
      instruction.textContent = `Picked up ${item[1]}. Click its matching folder or drag it there.`;
    });
    itemCard.addEventListener("dragstart", (event) => {
      selected = true;
      event.dataTransfer?.setData("text/plain", item[1]);
      instruction.textContent = `Dragging ${item[1]} — drop it in ${item[2]}.`;
    });
    itemShelf.appendChild(itemCard);

    const tryDrop = (folderName) => {
      if (!gameRunning || levelFinished) return;
      if (folderName !== item[2]) {
        loseLife("That folder does not match. Try another one.");
        return;
      }
      quizIndex += 1;
      addPoint("Nice drop! The project is organized.");
      if (!levelFinished) renderMission();
    };

    folderNames.forEach((folderName) => {
      const folder = document.createElement("button");
      folder.type = "button";
      folder.className = "drag-folder";
      folder.innerHTML = `<span aria-hidden="true">${folderIcons[folderName]}</span><strong>${folderName}</strong><small>Drop here</small>`;
      folder.addEventListener("click", () => {
        if (selected) tryDrop(folderName);
      });
      folder.addEventListener("dragover", (event) => {
        if (gameRunning) event.preventDefault();
      });
      folder.addEventListener("drop", (event) => {
        event.preventDefault();
        const draggedItem = event.dataTransfer?.getData("text/plain");
        if (draggedItem === item[1]) tryDrop(folderName);
      });
      folders.appendChild(folder);
    });
  };
  renderMission();
}

function drawMouseQuestGame(unit) {
  const tasks = getStageItems(unit.tasks);
  const board = makeGameShell("Use the mouse actions in each desktop mission.");
  const activity = document.createElement("div");
  activity.className = "mouse-quest-activity";
  const missionCount = document.createElement("p");
  missionCount.className = "order-progress";
  const prompt = document.createElement("h4");
  prompt.className = "shortcut-question";
  const scene = document.createElement("div");
  scene.className = "mouse-quest-scene";
  const characterCast = document.createElement("div");
  characterCast.className = "mouse-character-cast";
  characterCast.setAttribute("aria-label", "Mouse explorer character crew");
  unit.characters?.forEach(([emoji, name]) => {
    const character = document.createElement("span");
    character.className = "mouse-character-chip";
    character.title = name;
    character.innerHTML = `<span aria-hidden="true">${emoji}</span><strong>${name}</strong>`;
    characterCast.appendChild(character);
  });
  activity.append(missionCount, prompt, characterCast, scene);
  board.appendChild(activity);

  const completeTask = () => {
    quizIndex += 1;
    addPoint("Mouse mission complete!");
    if (!levelFinished) renderTask();
  };

  const renderTask = () => {
    const task = tasks[quizIndex % tasks.length];
    missionCount.textContent = `Mouse mission ${(quizIndex % tasks.length) + 1} of ${tasks.length}`;
    prompt.textContent = task[0];
    scene.replaceChildren();

    if (task[1] === "single" || task[1] === "double") {
      const file = document.createElement("button");
      file.type = "button";
      file.className = "mouse-desktop-file";
      file.innerHTML = `<span aria-hidden="true">${task[3] || (task[1] === "double" ? "📁" : "🚀")}</span><strong>${task[2]}</strong>`;
      if (task[1] === "single") {
        file.addEventListener("click", () => {
          if (!gameRunning || levelFinished) return;
          completeTask();
        });
      } else {
        let clickTimer = null;
        file.addEventListener("click", () => {
          if (!gameRunning || levelFinished) return;
          if (clickTimer !== null) {
            window.clearTimeout(clickTimer);
            clickTimer = null;
            completeTask();
          } else {
            gameFeedback.textContent = "One click selects it. Double-click to open!";
            clickTimer = window.setTimeout(() => { clickTimer = null; }, 450);
          }
        });
      }
      scene.appendChild(file);
    } else if (task[1] === "context") {
      const file = document.createElement("button");
      file.type = "button";
      file.className = "mouse-desktop-file";
      file.innerHTML = `<span aria-hidden="true">${task[3] || "🖼️"}</span><strong>Project item</strong>`;
      const hint = document.createElement("p");
      hint.className = "mouse-action-hint";
      hint.textContent = "Right-click the item to open its menu.";
      const menu = document.createElement("div");
      menu.className = "mouse-context-menu";
      menu.hidden = true;
      ["Open", "Copy", "Rename"].forEach((action) => {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = action;
        option.addEventListener("click", () => {
          if (!gameRunning || levelFinished) return;
          if (action === task[2]) completeTask();
          else loseLife("Try a different menu action.");
        });
        menu.appendChild(option);
      });
      const openMenu = () => {
        if (!gameRunning || levelFinished) return;
        menu.hidden = false;
        hint.textContent = "Choose the action named in your mission.";
      };
      file.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        openMenu();
      });
      const touchFallback = document.createElement("button");
      touchFallback.type = "button";
      touchFallback.className = "touch-context-open";
      touchFallback.textContent = "Open practice menu";
      touchFallback.addEventListener("click", openMenu);
      scene.append(file, hint, menu, touchFallback);
    } else {
      const scrollArea = document.createElement("div");
      scrollArea.className = "mouse-scroll-area";
      scrollArea.tabIndex = 0;
      const characterEmoji = task[3] || "📄";
      const rows = [
        "Welcome note",
        "Character sketch",
        "First scene",
        "Sound effects",
        task[2],
      ];
      let target = null;
      rows.forEach((rowName) => {
        if (rowName === task[2]) {
          target = document.createElement("button");
          target.type = "button";
          target.className = "mouse-scroll-target";
          target.disabled = true;
          target.textContent = `${characterEmoji} ${rowName}`;
          target.addEventListener("click", () => {
            if (scrollArea.scrollTop > 0) completeTask();
          });
          scrollArea.appendChild(target);
        } else {
          const row = document.createElement("p");
          row.className = "mouse-scroll-row";
          row.textContent = `📄 ${rowName}`;
          scrollArea.appendChild(row);
        }
      });
      scrollArea.addEventListener("scroll", () => {
        if (scrollArea.scrollTop > 0) {
          target.disabled = false;
          prompt.textContent = `Great scrolling! Now click “${task[2]}”.`;
        }
      });
      scene.appendChild(scrollArea);
    }
  };
  renderTask();
}

function drawQuizGame(unit) {
  const questions = getStageItems(unit.questions);
  const board = makeGameShell("Become the bug detective: investigate each clue and choose the fix.");
  const questionArea = document.createElement("div");
  questionArea.className = "unit-quiz";
  board.appendChild(questionArea);
  quizIndex = 0;
  const renderQuestion = () => {
    if (quizIndex >= questions.length) {
      passCurrentLevel();
      return;
    }
    const sourceQuestion = questions[quizIndex];
    const shuffled = shuffleAnswers(sourceQuestion[1], sourceQuestion[2]);
    const question = [...sourceQuestion];
    question[1] = shuffled.answers;
    question[2] = shuffled.correct;
    questionArea.replaceChildren();
    const missionHeader = document.createElement("div");
    missionHeader.className = "quiz-mission-header";
    const missionBadge = document.createElement("span");
    missionBadge.textContent = "🔍 Bug detective";
    const missionCount = document.createElement("strong");
    missionCount.textContent = `${quizIndex + 1} / ${questions.length}`;
    missionHeader.append(missionBadge, missionCount);
    const prompt = document.createElement("h4");
    prompt.textContent = question[0];
    const options = document.createElement("div");
    options.className = "unit-quiz-options";
    question[1].forEach((answer, answerIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "unit-quiz-answer";
      button.textContent = answer;
      button.addEventListener("click", () => {
        if (!gameRunning || levelFinished) return;
        if (answerIndex === question[2]) {
          quizIndex += 1;
          addPoint("Correct answer!");
          if (!levelFinished) renderQuestion();
        } else {
          button.classList.add("wrong-answer");
          loseLife("Not quite. Try another answer.");
        }
      });
      options.appendChild(button);
    });
    questionArea.append(missionHeader, prompt, options);
  };
  renderQuestion();
}

function drawChallengeQuiz(unit) {
  if (unit.type === "quiz") {
    drawBugFixSimulation(unit);
    return;
  }

  const renderers = {
    shortcut: drawShortcutGame,
    keys: drawKeyboardGame,
    target: drawTargetGame,
    drag: drawDragGame,
    "mouse-quest": drawMouseQuestGame,
    word: drawWordGame,
    order: drawOrderGame,
    memory: drawMemoryGame,
    draw: drawBadgeGame,
  };
  const renderer = renderers[unit.type];
  if (renderer) {
    renderer(unit);
  } else {
    drawQuestionStage(
      getChallengeQuestions(unit),
      "Activity challenge: complete the interactive task."
    );
  }
}

function drawBugFixSimulation(unit) {
  const board = makeGameShell("Bug repair lab: move the correct block into each broken slot, then run the project.");
  const lab = document.createElement("div");
  lab.className = "bug-repair-lab";
  const scenarios = [
    { title: "Character won't move", missing: "Move 10 steps", blocks: ["Move 10 steps", "Change backdrop", "Play sound"] },
    { title: "Nothing starts", missing: "When green flag clicked", blocks: ["When green flag clicked", "When project closes", "Say hello"] },
    { title: "Score resets incorrectly", missing: "Set score to 0", blocks: ["Set score to 0", "Change score by 10", "Hide score"] },
  ];
  let scenarioIndex = 0;

  const renderScenario = () => {
    lab.replaceChildren();
    if (scenarioIndex >= scenarios.length) {
      passCurrentLevel();
      return;
    }
    const scenario = scenarios[scenarioIndex];
    const title = document.createElement("h4");
    title.textContent = `${scenario.title} — Repair ${scenarioIndex + 1} of ${scenarios.length}`;
    const workspace = document.createElement("div");
    workspace.className = "bug-project-workspace";
    const stage = document.createElement("div");
    stage.className = "bug-project-stage";
    stage.innerHTML = "<span aria-hidden=\"true\">🤖</span><strong>Project preview</strong>";
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "bug-empty-slot";
    slot.textContent = "Drop/choose the missing block";
    const blockTray = document.createElement("div");
    blockTray.className = "bug-block-tray";
    scenario.blocks.forEach((blockText) => {
      const block = document.createElement("button");
      block.type = "button";
      block.className = "bug-code-block";
      block.textContent = blockText;
      block.addEventListener("click", () => {
        if (!gameRunning || levelFinished) return;
        if (blockText === scenario.missing) {
          slot.textContent = blockText;
          slot.classList.add("filled");
          block.classList.add("placed");
          block.disabled = true;
          const runButton = document.createElement("button");
          runButton.type = "button";
          runButton.className = "bug-run-button";
          runButton.textContent = "▶ Run repaired project";
          runButton.addEventListener("click", () => {
            if (!gameRunning || levelFinished) return;
            scenarioIndex += 1;
            quizIndex += 1;
            addPoint("Bug repaired and project ran!");
            if (!levelFinished) renderScenario();
          });
          lab.querySelector(".bug-run-button")?.remove();
          lab.appendChild(runButton);
        } else {
          block.classList.add("wrong-answer");
          loseLife("That block does not fix this bug.");
        }
      });
      blockTray.appendChild(block);
    });
    workspace.append(stage, slot);
    lab.append(title, workspace, blockTray);
  };
  board.appendChild(lab);
  quizIndex = 0;
  renderScenario();
}

function drawStageQuiz(unit) {
  drawQuestionStage(
    getReviewQuestions(unit),
    "Final keyboard reasoning round: solve the whole-level challenges once. The timer sets the round length."
  );
}

function drawQuestionStage(questions, instruction) {
  const board = makeGameShell(instruction);
  const quizArea = document.createElement("div");
  quizArea.className = "unit-quiz";
  board.appendChild(quizArea);

  quizIndex = 0;
  const finishOnCompletion = questions.length >= 12;
  let quizFinished = false;
  const finishQuiz = () => {
    if (quizFinished) return;
    quizFinished = true;
    const requiredCorrect = Math.ceil(questions.length * 0.7);
    stopCountdown();
    if (questions.length > 0 && currentScore >= requiredCorrect) {
      passCurrentLevel();
    } else {
      failQuizAttempt(
        questions.length > 0
          ? `You got ${currentScore} of ${questions.length} correct; ${requiredCorrect} is required for the 70% pass mark.`
          : "There are no questions in this round."
      );
    }
  };
  const renderQuestion = () => {
    if (quizFinished) return;
    quizArea.replaceChildren();
    if (!questions.length || quizIndex >= questions.length) {
      if (finishOnCompletion) {
        finishQuiz();
      } else {
        const requiredCorrect = Math.ceil(questions.length * 0.7);
        if (questions.length > 0 && currentScore >= requiredCorrect) {
          passCurrentLevel();
        } else {
          failQuizAttempt(
            `You got ${currentScore} of ${questions.length} correct; ${requiredCorrect} is required for the 70% pass mark.`
          );
        }
      }
      return;
    }
    const sourceQuestion = questions[quizIndex];
    const shuffled = shuffleAnswers(sourceQuestion.answers, sourceQuestion.correct);
    const question = { ...sourceQuestion, ...shuffled };
    const missionHeader = document.createElement("div");
    missionHeader.className = "quiz-mission-header";
    const missionBadge = document.createElement("span");
    missionBadge.textContent = "⚡ Think it through";
    const missionCount = document.createElement("strong");
    missionCount.textContent = `${quizIndex + 1} / ${questions.length}`;
    missionHeader.append(missionBadge, missionCount);
    const prompt = document.createElement("h4");
    prompt.textContent = "Choose the strongest answer";
    const title = document.createElement("p");
    title.className = "stage-prompt";
    title.textContent = question.prompt;
    const options = document.createElement("div");
    options.className = "unit-quiz-options";
    question.answers.forEach((answer, answerIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "unit-quiz-answer";
      button.textContent = answer;
      button.addEventListener("click", () => {
        if (!gameRunning || levelFinished) return;
        if (answerIndex === question.correct) {
          quizIndex += 1;
          addPoint("Correct! Quiz question complete.");
          if (finishOnCompletion && quizIndex >= questions.length) {
            finishQuiz();
          } else if (!levelFinished) {
            renderQuestion();
          }
        } else {
          button.classList.add("wrong-answer");
          loseLife("Not quite. Review the question and try again.");
        }
      });
      options.appendChild(button);
    });
    quizArea.append(missionHeader, prompt, title, options);
  };
  renderQuestion();
}

function drawWordGame(unit) {
  const words = getStageItems(unit.words);
  const board = makeGameShell(
    unit.characters
      ? "Pick a rocket buddy, spell the displayed word correctly, and launch!"
      : "Spell the displayed word correctly."
  );
  if (unit.characters) {
    drawBuddyWordGame(unit, board, words);
    return;
  }
  let wordIndex = 0;
  const wordCard = document.createElement("div");
  wordCard.className = "word-card";
  const input = document.createElement("input");
  input.className = "word-input";
  input.type = "text";
  input.autocomplete = "off";
  input.setAttribute("aria-label", "Type the displayed word");
  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "action-button";
  submit.textContent = "Next word";
  const updateWord = () => {
    const word = words[wordIndex % words.length];
    wordCard.replaceChildren();
    const label = document.createElement("span");
    label.textContent = "Spell this word";
    const wordText = document.createElement("strong");
    wordText.textContent = word;
    wordCard.append(label, wordText);
    input.value = "";
    input.maxLength = word.length;
    submit.disabled = true;
  };
  input.addEventListener("input", () => {
    if (!gameRunning || levelFinished) return;
    submit.disabled = input.value.length === 0;
  });
  submit.addEventListener("click", () => {
    if (!gameRunning || levelFinished) return;
    const word = words[wordIndex % words.length];
    if (input.value.toUpperCase() !== word) {
      loseLife("That spelling is not quite right. Check the word and try again.");
      return;
    }
    wordIndex += 1;
    addPoint("Correct spelling! Rocket launched!");
    if (!levelFinished) {
      updateWord();
      input.focus();
    }
  });
  updateWord();
  board.append(wordCard, input, submit);
}

function drawBuddyWordGame(unit, board, words) {
  let wordIndex = 0;
  let selectedCharacter = 0;
  const chooser = document.createElement("div");
  chooser.className = "word-buddy-chooser";
  chooser.setAttribute("role", "group");
  chooser.setAttribute("aria-label", "Choose a rocket buddy");
  const spotlight = document.createElement("div");
  spotlight.className = "word-rocket-stage";
  const characterPicture = document.createElement("span");
  characterPicture.className = "word-buddy-picture";
  characterPicture.setAttribute("aria-hidden", "true");
  const characterSpeech = document.createElement("div");
  characterSpeech.className = "word-buddy-speech";
  const characterName = document.createElement("strong");
  const characterMessage = document.createElement("span");
  characterSpeech.append(characterName, characterMessage);
  const rocketPicture = document.createElement("span");
  rocketPicture.className = "word-rocket-picture";
  rocketPicture.setAttribute("aria-hidden", "true");
  rocketPicture.textContent = "🚀";
  spotlight.append(characterPicture, characterSpeech, rocketPicture);

  const wordCard = document.createElement("div");
  wordCard.className = "word-card buddy-word-card";
  const input = document.createElement("input");
  input.className = "word-input";
  input.type = "text";
  input.autocomplete = "off";
  input.setAttribute("aria-label", "Spell the displayed word");
  const fuelProgress = document.createElement("div");
  fuelProgress.className = "word-fuel-progress";
  fuelProgress.setAttribute("role", "progressbar");
  fuelProgress.setAttribute("aria-label", "Rocket fuel typing progress");
  fuelProgress.setAttribute("aria-valuemin", "0");
  fuelProgress.setAttribute("aria-valuemax", "0");
  fuelProgress.setAttribute("aria-valuenow", "0");
  const fuelFill = document.createElement("span");
  fuelProgress.appendChild(fuelFill);
  const fuelLabel = document.createElement("p");
  fuelLabel.className = "word-fuel-label";
  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "action-button word-launch-button";
  submit.textContent = "Launch rocket!";

  const updateCharacter = (message = "Pick a word and help me launch!") => {
    const character = unit.characters[selectedCharacter];
    characterPicture.textContent = character.emoji;
    characterName.textContent = character.name;
    characterMessage.textContent = message;
    chooser.querySelectorAll(".word-buddy-choice").forEach((button, index) => {
      button.classList.toggle("selected", index === selectedCharacter);
      button.setAttribute("aria-pressed", String(index === selectedCharacter));
    });
  };

  unit.characters.forEach((character, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "word-buddy-choice";
    button.setAttribute("aria-label", `Choose ${character.name}`);
    const picture = document.createElement("span");
    picture.setAttribute("aria-hidden", "true");
    picture.textContent = character.emoji;
    const name = document.createElement("strong");
    name.textContent = character.name;
    button.append(picture, name);
    button.addEventListener("click", () => {
      if (!gameRunning || levelFinished) return;
      selectedCharacter = index;
      updateCharacter(`${character.name} is ready for a word challenge!`);
    });
    chooser.appendChild(button);
  });

  const updateWord = () => {
    const word = words[wordIndex % words.length];
    wordCard.replaceChildren();
    const label = document.createElement("span");
    label.textContent = `${word.length} characters to fuel the rocket`;
    const characters = document.createElement("div");
    characters.className = "word-character-list";
    characters.setAttribute("aria-label", `Characters: ${word.split("").join(", ")}`);
    [...word].forEach((letter) => {
      const character = document.createElement("span");
      character.className = "word-character";
      character.textContent = letter;
      characters.appendChild(character);
    });
    wordCard.append(label, characters);
    input.value = "";
    input.maxLength = word.length;
    fuelProgress.setAttribute("aria-valuemax", String(word.length));
    fuelProgress.setAttribute("aria-valuenow", "0");
    fuelFill.style.width = "0%";
    fuelLabel.textContent = `0 / ${word.length} characters`;
    submit.disabled = true;
    updateCharacter(`Spell “${word}” exactly, then launch!`);
  };

  input.addEventListener("input", () => {
    if (!gameRunning || levelFinished) return;
    const word = words[wordIndex % words.length];
    const typed = input.value.toUpperCase();
    const matchingCharacters = [...word].reduce(
      (count, letter, index) => count + (typed[index] === letter ? 1 : 0),
      0
    );
    fuelProgress.setAttribute("aria-valuenow", String(matchingCharacters));
    fuelFill.style.width = `${(matchingCharacters / word.length) * 100}%`;
    fuelLabel.textContent = `${matchingCharacters} / ${word.length} letters correct`;
    submit.disabled = input.value.length === 0;
    if (typed === word) {
      updateCharacter("Perfect spelling! Press Launch rocket!");
    } else {
      updateCharacter("Check each letter and keep spelling!");
    }
  });

  submit.addEventListener("click", () => {
    if (!gameRunning || levelFinished) return;
    const word = words[wordIndex % words.length];
    if (input.value.toUpperCase() !== word) {
      loseLife("That spelling is not quite right. Check the word and try again.");
      return;
    }
    const character = unit.characters[selectedCharacter];
    wordIndex += 1;
    spotlight.classList.remove("launching");
    void spotlight.offsetWidth;
    spotlight.classList.add("launching");
    updateCharacter(`${character.name} blasted off! Great spelling!`);
    addPoint(`${character.name} blasted off! Correct spelling!`);
    if (!levelFinished) {
      updateWord();
      input.focus();
    }
  });

  updateCharacter();
  updateWord();
  board.append(chooser, spotlight, wordCard, input, fuelProgress, fuelLabel, submit);
}

function drawOrderGame(unit) {
  const isReverseOrder = currentStage === 1;
  const board = makeGameShell(
    isReverseOrder
      ? "Challenge: work backward from the ending to the first step."
      : "Choose the story steps in the correct order."
  );
  orderIndex = 0;
  const prompt = document.createElement("p");
  prompt.className = "order-progress";
  const list = document.createElement("div");
  list.className = "unit-order-list";
  const practiceRounds = !isReverseOrder && unit.practiceRounds
    ? [unit.items, ...unit.practiceRounds]
    : null;
  const remainingRounds = practiceRounds ? [...practiceRounds] : null;
  let activeItems = unit.items;
  let roundNumber = 0;
  const renderRound = () => {
    if (remainingRounds) {
      activeItems = remainingRounds.shift();
      if (!activeItems) {
        prompt.textContent = `All ${practiceRounds.length} unique stories completed!`;
        list.replaceChildren();
        return;
      }
      roundNumber += 1;
    }
    let shuffled = [...activeItems.keys()];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    orderIndex = 0;
    const roundLabel = practiceRounds ? `Story ${roundNumber} of ${practiceRounds.length}. ` : "";
    prompt.textContent = `${roundLabel}${isReverseOrder ? "Choose the ending first." : "Choose the first step."}`;
    list.replaceChildren();
    shuffled.forEach((itemIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "unit-order-item";
      button.textContent = activeItems[itemIndex];
      button.dataset.itemIndex = itemIndex;
      button.addEventListener("click", () => {
        if (!gameRunning || levelFinished) return;
        const expectedIndex = isReverseOrder ? activeItems.length - 1 - orderIndex : orderIndex;
        if (Number(button.dataset.itemIndex) === expectedIndex) {
          button.disabled = true;
          button.classList.add("order-correct");
          orderIndex += 1;
          addPoint("That step is in the right place!");
          if (!levelFinished && orderIndex === activeItems.length) {
            renderRound();
          } else if (!levelFinished) {
            prompt.textContent = isReverseOrder
              ? `${roundLabel}Choose step ${activeItems.length - orderIndex} from the end.`
              : `${roundLabel}Choose step ${orderIndex + 1}.`;
          }
        } else {
          loseLife("Try the step that comes earlier.");
        }
      });
      list.appendChild(button);
    });
  };
  renderRound();
  board.append(prompt, list);
}

function drawMemoryGame() {
  const board = makeGameShell("Watch the pattern, then click the fruits in order.");
  const colors = [
    { name: "Cherry", emoji: "🍒", className: "memory-cherry" },
    { name: "Lemon", emoji: "🍋", className: "memory-lemon" },
    { name: "Blueberry", emoji: "🫐", className: "memory-blueberry" },
    { name: "Apple", emoji: "🍏", className: "memory-apple" },
  ];
  memoryPattern = Array.from(
    { length: difficultySettings[getEffectiveDifficulty()].memoryLength },
    () => Math.floor(Math.random() * colors.length)
  );
  memoryInput = [];
  const pattern = document.createElement("p");
  pattern.className = "memory-pattern";
  pattern.textContent = "❔  →  ❔  →  ❔";
  const buttons = document.createElement("div");
  buttons.className = "memory-buttons";
  const message = document.createElement("p");
  message.textContent = "Press Start to watch the pattern.";
  board.append(pattern, message, buttons);
  let memoryReady = false;
  let patternTimer = null;
  const showPattern = () => {
    memoryReady = false;
    pattern.textContent = memoryPattern.map((index) => colors[index].emoji).join("  →  ");
    message.textContent = "Watch closely!";
    window.clearTimeout(patternTimer);
    patternTimer = window.setTimeout(() => {
      if (pattern.isConnected && !levelFinished && gameRunning) {
        pattern.textContent = memoryPattern.map(() => "❔").join("  →  ");
        message.textContent = "Your turn! Repeat the fruit pattern.";
        memoryReady = true;
      }
    }, 1800);
  };
  colors.forEach((color, colorIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `memory-button ${color.className}`;
    button.textContent = color.emoji;
    button.setAttribute("aria-label", color.name);
    button.addEventListener("click", () => {
      if (!gameRunning || !memoryReady || levelFinished) return;
      if (memoryPattern[memoryInput.length] !== colorIndex) {
        memoryInput = [];
        loseLife("Oops! Watch the pattern again and try once more.");
        if (levelFinished) return;
        showPattern();
        return;
      }
      memoryInput.push(colorIndex);
      message.textContent = `${memoryInput.length} of ${memoryPattern.length}`;
      if (memoryInput.length === memoryPattern.length) {
        memoryInput = [];
        addPoint("Pattern repeated!");
        if (!levelFinished) {
          memoryPattern = Array.from(
            { length: difficultySettings[getEffectiveDifficulty()].memoryLength },
            () => Math.floor(Math.random() * colors.length)
          );
          showPattern();
        }
      }
    });
    buttons.appendChild(button);
  });
  currentGameStart = showPattern;
  currentGamePause = () => {
    if (!memoryReady) {
      window.clearTimeout(patternTimer);
      pattern.textContent = memoryPattern.map(() => "❔").join("  →  ");
      message.textContent = "Paused. Press Resume to watch again.";
    }
  };
  currentGameResume = () => {
    if (!memoryReady) showPattern();
  };
}

function drawBadgeGame() {
  const stampsToPass = currentGoal;
  const board = makeGameShell(`Choose a color and stamp ${stampsToPass} spots on your badge to pass.`);
  const canvas = document.createElement("canvas");
  canvas.className = "badge-canvas";
  canvas.width = 560;
  canvas.height = 220;
  canvas.setAttribute("aria-label", "Click to stamp shapes and make a badge");
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff8d8";
  context.fillRect(0, 0, canvas.width, canvas.height);
  const palette = document.createElement("div");
  palette.className = "paint-palette";
  ["#e86d4b", "#ef8b38", "#f6ca52", "#6da94e", "#4aa6d2", "#626db4", "#9a65a7"].forEach((color) => {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "paint-swatch";
    swatch.style.backgroundColor = color;
    swatch.setAttribute("aria-label", `Choose ${color} paint`);
    swatch.addEventListener("click", () => { selectedPaint = color; });
    palette.appendChild(swatch);
  });
  canvas.addEventListener("click", (event) => {
    if (!gameRunning || levelFinished) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * (canvas.width / bounds.width);
    const y = (event.clientY - bounds.top) * (canvas.height / bounds.height);
    context.fillStyle = selectedPaint;
    context.beginPath();
    context.arc(x, y, 16, 0, Math.PI * 2);
    context.fill();
    addPoint("Badge stamp added!");
  });
  board.append(canvas, palette);
}

gamePlayButton.addEventListener("click", () => {
  if (currentUnit === null) return;
  if (gamePaused) {
    gamePaused = false;
    gameRunning = true;
    gameBox.inert = false;
    gamePanel.classList.add("playing");
    gamePanel.classList.remove("paused");
    hideGameOverlay();
    currentGameResume?.();
    setGameControlState();
    startCountdown();
  } else if (gameRunning || levelFinished) {
    loadUnit(currentUnit, currentStage);
    startCurrentGame();
  } else {
    startCurrentGame();
  }
});

gamePauseButton.addEventListener("click", () => {
  if (!gameRunning) return;
  gameRunning = false;
  gamePaused = true;
  stopCountdown();
  gameBox.inert = true;
  gamePanel.classList.remove("playing");
  gamePanel.classList.add("paused");
  currentGamePause?.();
  showGameOverlay("Paused!", "Take a breather. Press Resume when you're ready.", "⏸️");
  setGameControlState();
});

gameFinishButton.addEventListener("click", () => {
  if (!gameRunning && !gamePaused) return;
  endCurrentGame(
    levelPassed
      ? "Level finished. You passed! Choose Next level or Play again."
      : `Game finished: ${currentScore} / ${currentGoal}. Press Play to try again.`
  );
});

gameNextButton.addEventListener("click", () => {
  if (gameNextButton.hidden || gameNextButton.disabled) return;
  if (currentStage < 2) {
    loadUnit(currentUnit, currentStage + 1);
  } else if (currentUnit < units.length - 1) {
    loadUnit(currentUnit + 1);
  }
});

document.querySelectorAll("#practiceStages button").forEach((button) => {
  button.addEventListener("click", () => {
    if (currentUnit === null || button.disabled) return;
    loadUnit(currentUnit, Number(button.dataset.stage));
  });
});

gameFullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === gameBox) {
      await document.exitFullscreen();
    } else if (gameBox.requestFullscreen) {
      await gameBox.requestFullscreen();
    } else {
      throw new Error("Fullscreen is not supported by this browser.");
    }
  } catch (error) {
    console.error("Could not change game fullscreen mode.", error);
    gameFeedback.textContent = "Full screen is not available in this browser.";
    gameFeedback.className = "game-feedback error";
  }
});

document.addEventListener("fullscreenchange", () => {
  const isFullscreen = document.fullscreenElement === gameBox;
  gameFullscreenButton.textContent = isFullscreen ? "⛶ Exit full screen" : "⛶ Full screen";
  gameFullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  const sceneExitButton = gameBox.querySelector(".scene-fullscreen-exit");
  if (isFullscreen && !sceneExitButton) {
    const exitButton = document.createElement("button");
    exitButton.type = "button";
    exitButton.className = "scene-fullscreen-exit";
    exitButton.textContent = "✕ Exit full screen";
    exitButton.addEventListener("click", () => gameFullscreenButton.click());
    gameBox.appendChild(exitButton);
  } else if (!isFullscreen) {
    sceneExitButton?.remove();
  }
});

gameTimerSelect.addEventListener("change", () => {
  if (currentUnit !== null) loadUnit(currentUnit);
});

gameDifficultySelect.addEventListener("change", () => {
  if (currentUnit !== null) loadUnit(currentUnit);
});

document.getElementById("startPractice").addEventListener("click", () => {
  document.getElementById("practiceStation").scrollIntoView({ behavior: "smooth" });
});

renderRoadmap();
const firstUnit = firstAvailableUnit();
loadUnit(firstUnit < 0 ? units.length - 1 : firstUnit);
