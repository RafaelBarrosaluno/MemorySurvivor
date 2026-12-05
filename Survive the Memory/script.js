// -- TODOS OS AUDIOS! --
const footstepsSound = new Audio('assets/sounds/footsteps.mp3');
const jackieyLaughSound = new Audio('assets/sounds/jackiey-laugh.mp3');
const keyClickSound = new Audio('assets/sounds/key-click.mp3');
const codeCorrectSound = new Audio('assets/sounds/code-correct.mp3');
const codeWrongSound = new Audio('assets/sounds/code-wrong.mp3');
const hopSound = new Audio('assets/sounds/hop.mp3');
const glitchErrorSound = new Audio('assets/sounds/glitch-error.mp3');
const victorySound = new Audio('assets/sounds/victory.mp3');
const jumpscareSound = new Audio('assets/sounds/jumpscare.mp3');
jackieyLaughSound.loop = true;


const ASSETS = {
  jumpscareBodies: {
    'Cake Bear': 'assets/animatronics/jumpscares/body-cake-bear.png',
    'Jackiey':   'assets/animatronics/jumpscares/body-jackiey.png',
    'Zord':      'assets/animatronics/jumpscares/body-zord.png',
    'Hoopster':  'assets/animatronics/jumpscares/body-hoopster.png',
    'Cool-Bot':  'assets/animatronics/jumpscares/body-cool-bot.png'
  },
  jumpscareHeads: {
    'Cake Bear': 'assets/animatronics/jumpscares/head-cake-bear.png',
    'Jackiey':   'assets/animatronics/jumpscares/head-jackiey.png',
    'Zord':      'assets/animatronics/jumpscares/head-zord.png',
    'Hoopster':  'assets/animatronics/jumpscares/head-hoopster.png',
    'Cool-Bot':  'assets/animatronics/jumpscares/head-cool-bot.png'
  },

  cakeBear: {
    '0':       'assets/animatronics/cake-bear-0.png',
    '1':       'assets/animatronics/cake-bear-1.png',
    '2-left':  'assets/animatronics/cake-bear-2-L.png',
    '2-right': 'assets/animatronics/cake-bear-2-R.png',
    '3-left':  'assets/animatronics/cake-bear-3-L.png',
    '3-right': 'assets/animatronics/cake-bear-3-R.png',
    '4':       'assets/animatronics/cake-bear-4.png'
  },
  
  zord: {
    '1-left':  'assets/zord/stage-1-left.png',
    '1-right': 'assets/zord/stage-1-right.png',
    '2-left':  'assets/zord/stage-2-left.png',
    '2-right': 'assets/zord/stage-2-right.png'
  },
  // Os 6 anúncios dos pop-ups do Zord
  popupAds: [
    'assets/animatronics/zord-ads/ad1.png', 'assets/animatronics/zord-ads/ad2.png', 'assets/animatronics/zord-ads/ad3.png',
    'assets/animatronics/zord-ads/ad4.png', 'assets/animatronics/zord-ads/ad5.png', 'assets/animatronics/zord-ads/ad6.png'
  ],
  hoopster: {
    enter: 'assets/animatronics/hoopster-1png',  
    idle:  'assets/animatronics/hoopster-1.png',    
    hurt: [                              
      'assets/animatronics/hoopster-hit1.png',
      'assets/animatronics/hoopster-hit2.png',
      'assets/animatronics/hoopster-hit3.png'
    ],
    exit:  'assets/animatronics/hoopster-defeated.png'     
  },
  coolBot: {
    cardSymbol: 'assets/animatronics/cool-bot-symbol.png',  
    strike:     'assets/animatronics/cool-bot-wrong.png'      
  }
};

function preloadAssets() {
  const walk = (v) => {
    if (typeof v === 'string') { const img = new Image(); img.src = v; }
    else Object.values(v).forEach(walk);
  };
  walk(ASSETS);
}
preloadAssets();

function playFootsteps() {
  footstepsSound.currentTime = 0;
  footstepsSound.play().catch(e => console.log('Audio wait'));
}


let gameOver = false;
let jumpscareActive = false;
let isExtrasTest = false;

// Efeito estático
const canvas = document.getElementById('static-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

function generateStatic() {
  const imageData = ctx.createImageData(canvas.width, canvas.height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const value = Math.random() * 255;
    data[i] = value; data[i + 1] = value; data[i + 2] = value; data[i + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
  requestAnimationFrame(generateStatic);
}
generateStatic();

// Noite completa!
const RAINBOW_COLORS = ['#ff2222', '#ff9900', '#ffff22', '#33ff33', '#33ccff', '#cc33ff'];
let rainbowInterval = null;

function initShiftCompleteText() {
  const textElem = document.getElementById('shift-complete-text');
  const text = "SHIFT COMPLETE!";
  textElem.innerHTML = '';
  
  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.className = 'rainbow-char';
    span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
    span.style.color = '#ffffff';
    textElem.appendChild(span);
  }
}
initShiftCompleteText();

function startRainbowShift() {
  const chars = document.querySelectorAll('.rainbow-char');
  let colorOffset = 0;

  if (rainbowInterval) clearInterval(rainbowInterval);
  
  rainbowInterval = setInterval(() => {
    chars.forEach((char, idx) => {
      const colorIndex = (idx + colorOffset) % RAINBOW_COLORS.length;
      char.style.color = RAINBOW_COLORS[colorIndex];
    });
    colorOffset = (colorOffset + 1) % RAINBOW_COLORS.length;
  }, 350);
}

function stopRainbowShift() {
  if (rainbowInterval) clearInterval(rainbowInterval);
}

// Para salvar o jogo:
function checkSaveData() {
  const savedNight = localStorage.getItem('nightWatch_savedNight');
  const continueBtn = document.getElementById('continue-btn');
  if (continueBtn) {
    continueBtn.disabled = !(savedNight && parseInt(savedNight) > 1);
  }
}

function startNewGame() {
  localStorage.setItem('nightWatch_savedNight', 1);
  document.getElementById('main-menu').classList.add('hidden');
  document.getElementById('game-over-screen').classList.add('hidden');
  setupNight(1);
}

function continueGame() {
  const savedNight = parseInt(localStorage.getItem('nightWatch_savedNight')) || 1;
  document.getElementById('main-menu').classList.add('hidden');
  document.getElementById('game-over-screen').classList.add('hidden');
  setupNight(savedNight);
}

// Extras!
function openExtras() {
  document.getElementById('main-menu').classList.add('hidden');
  document.getElementById('extras-menu').classList.remove('hidden');
}

function closeExtras() {
  document.getElementById('extras-menu').classList.add('hidden');
  document.getElementById('main-menu').classList.remove('hidden');
}

function testJumpscare(characterName) {
  isExtrasTest = true;
  triggerJumpscare(characterName);
}

checkSaveData();

// Jacky
const codeInputElem = document.getElementById('code-input');
if (codeInputElem) {
  codeInputElem.addEventListener('input', () => {
    codeInputElem.value = codeInputElem.value.replace(/[^0-9]/g, '');
  });
  // teclas digitadas no campo não podem ser engolidas pelos atalhos do jogo (A/D/setas)
  codeInputElem.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') submitCode();
  });
  codeInputElem.addEventListener('keyup', (e) => e.stopPropagation());
  // clicar em qualquer lugar da TV foca o campo
  document.getElementById('tv-screen').addEventListener('pointerdown', (e) => {
    if (!codeInputElem.disabled && e.target !== document.getElementById('submit-code-btn')) {
      setTimeout(() => codeInputElem.focus({ preventScroll: true }), 0);
    }
  });
}


let currentScreen = 'cards';
let isPanning = false;

function panTo(targetScreen) {
  if (isPanning || currentScreen === targetScreen) return;
  isPanning = true;

  const track = document.getElementById('camera-track');
  track.className = `view-${targetScreen}`;
  currentScreen = targetScreen;

  updateHoopsterScreenPosition();

  setTimeout(() => { isPanning = false; }, 600);
}

document.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) e.preventDefault();
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
    if (currentScreen === 'hallway') panTo('cards');
    else if (currentScreen === 'cards') panTo('table');
  }
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
    if (currentScreen === 'table') panTo('cards');
    else if (currentScreen === 'cards') panTo('hallway');
  }
});

// Truque para pular a noite: Shift + Ctrl + S + N ( Para testar se tudo funciona )
let keysPressed = {};

window.addEventListener('keydown', (e) => {
  keysPressed[e.key.toLowerCase()] = true;

  if (e.shiftKey && e.ctrlKey && keysPressed['s'] && keysPressed['n']) {
    const isMenuVisible = !document.getElementById('main-menu').classList.contains('hidden');
    const isGameOverVisible = !document.getElementById('game-over-screen').classList.contains('hidden');
    if (!isMenuVisible && !isGameOverVisible && !gameOver) {
      console.log("Dev Cheat Triggered: Night Skipped!");
      finishNight();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keysPressed[e.key.toLowerCase()] = false;
});

// Noites:
let currentNight = 1;
let currentWave = 0;
let matchedPairsInWave = 0;
let targetPairsInCurrentWave = 6;
let coolBotStrikes = 0;
let panButtonTimeout = null;

const NIGHT_SETTINGS = {
  1: { waves: 3,  cakeBearSpeed: null,  jackieySpeed: null,  zordActive: false, hoopsterActive: false, coolBotActive: false },
  2: { waves: 5,  cakeBearSpeed: 12000, jackieySpeed: null,  zordActive: false, hoopsterActive: false, coolBotActive: false },
  3: { waves: 8,  cakeBearSpeed: 8000,  jackieySpeed: 40000, zordActive: false, hoopsterActive: true,  hoopsterCooldown: 30000, coolBotActive: false },
  4: { waves: 12, cakeBearSpeed: 7000,  jackieySpeed: null,  zordActive: true,  popInterval: 6000, zordHallwayInterval: 18000, zordDelay: 40000, hoopsterActive: false, coolBotActive: true },
  5: { waves: 18, cakeBearSpeed: 6500,  jackieySpeed: 25000, zordActive: true,  popInterval: 4500, zordHallwayInterval: 16000, zordDelay: 30000, hoopsterActive: true, hoopsterCooldown: 20000, coolBotActive: true }
};

function setupNight(nightNum) {
  gameOver = false;
  jumpscareActive = false;
  
  currentNight = nightNum;
  currentWave = 0;
  matchedPairsInWave = 0;
  coolBotStrikes = 0;

  const isCoolBotActive = NIGHT_SETTINGS[currentNight].coolBotActive;
  const strikeDisplay = document.getElementById('strike-display');
  
  if (isCoolBotActive) {
    strikeDisplay.classList.remove('hidden');
    updateStrikeDisplay();
  } else {
    strikeDisplay.classList.add('hidden');
  }

  document.getElementById('night-display').textContent = `NIGHT ${currentNight}`;
  document.getElementById('wave-flash').classList.add('hidden');
  document.getElementById('clock-out-btn').classList.add('hidden');
  document.getElementById('memory-game-container').style.display = 'flex';

  showAndSchedulePanButtons();

  resetMonsterLoops();
  startMonsterLoopsForNight();
  resetCardsForNewWave();
}

function showAndSchedulePanButtons() {
  const panBtns = document.querySelectorAll('.pan-btn');
  panBtns.forEach(btn => btn.classList.remove('fade-out'));

  if (panButtonTimeout) clearTimeout(panButtonTimeout);
  panButtonTimeout = setTimeout(() => {
    panBtns.forEach(btn => btn.classList.add('fade-out'));
  }, 15000);
}

function flashWaveProgress() {
  const targetWaves = NIGHT_SETTINGS[currentNight].waves;
  const flashElem = document.getElementById('wave-flash');
  
  flashElem.textContent = `WAVE ${currentWave}/${targetWaves}`;
  flashElem.classList.remove('hidden');

  setTimeout(() => {
    flashElem.classList.add('hidden');
  }, 2500);
}

function updateStrikeDisplay() {
  // um "X" (PNG) para cada strike, no canto superior esquerdo
  const strikeDisplay = document.getElementById('strike-display');
  strikeDisplay.innerHTML = '';
  for (let i = 0; i < Math.min(coolBotStrikes, 3); i++) {
    const img = document.createElement('img');
    img.src = ASSETS.coolBot.strike;
    img.alt = 'X';
    img.draggable = false;
    strikeDisplay.appendChild(img);
  }
}

function finishNight() {
  resetMonsterLoops();
  
  const transitionScreen = document.getElementById('transition-screen');
  const shiftContainer = document.getElementById('shift-complete-container');
  const nightIntroElem = document.getElementById('night-intro-text');

  transitionScreen.classList.remove('hidden');
  shiftContainer.classList.remove('hidden');
  nightIntroElem.classList.add('hidden');

  void transitionScreen.offsetWidth;
  transitionScreen.classList.add('fade-in');

  victorySound.currentTime = 0;
  victorySound.play().catch(e => console.log('Audio wait'));
  startRainbowShift();

  setTimeout(() => {
    stopRainbowShift();
    shiftContainer.classList.add('hidden');

    if (currentNight < 5) {
      const nextNight = currentNight + 1;
      localStorage.setItem('nightWatch_savedNight', nextNight);

      nightIntroElem.textContent = `NIGHT ${nextNight}`;
      nightIntroElem.classList.remove('hidden');

      setTimeout(() => {
        transitionScreen.classList.remove('fade-in');
        setTimeout(() => {
          transitionScreen.classList.add('hidden');
          setupNight(nextNight);
        }, 1500);
      }, 3000);

    } else {
      nightIntroElem.textContent = "CONGRATULATIONS!";
      nightIntroElem.classList.remove('hidden');
      localStorage.removeItem('nightWatch_savedNight');

      setTimeout(() => {
        location.reload();
      }, 4000);
    }
  }, 5000);
}


let monsterInterval = null;
let cakeBearDangerTimer = null;
let cakeBearStage = 0;
let cakeBearSide = 'left'; 
const maxStage = 4;

let isJackieyActive = false;
let secretCode = [];
let jackieyTimer = null;
let jackieyAttackTimeout = null;

let zordActive = false;
let zordOnCooldown = false;
let zordInfected = false;
let popupInterval = null;
let zordHallwayTimer = null;
let zordDangerTimer = null;
let zordStageTimer = null;
let zordStage = 1;
let zordSide = 'left';
const ZORD_STAGE_MS = 3500;   // tempo em cada porta (2 portas = 7s até infectar)
let activePopupsCount = 0;

let isHoopsterPresent = false;
let hoopsterTargetScreen = 'cards';
let hoopsterClicksLeft = 3;
let hoopsterAttackTimer = null;
let hoopsterLoopTimer = null;
let hoopsterHits = 0;
let hoopsterEnterTimer = null;
let hoopsterExitTimer = null;
let hoopsterHideTimer = null;
const HOOPSTER_ENTER_MS = 1100;   // duração da animação de entrada (igual ao CSS)
const HOOPSTER_EXIT_MS = 900;     // duração da animação de saída (igual ao CSS)
const HOOPSTER_DEFEAT_PAUSE_MS = 350;  // mostra o último sprite "machucado" antes de sair

function resetMonsterLoops() {
  if (monsterInterval) clearInterval(monsterInterval);
  if (cakeBearDangerTimer) clearTimeout(cakeBearDangerTimer);
  if (jackieyTimer) clearTimeout(jackieyTimer);
  if (jackieyAttackTimeout) clearTimeout(jackieyAttackTimeout);
  if (popupInterval) clearInterval(popupInterval);
  if (zordHallwayTimer) clearTimeout(zordHallwayTimer);
  if (zordDangerTimer) clearTimeout(zordDangerTimer);
  if (zordStageTimer) clearTimeout(zordStageTimer);
  if (hoopsterAttackTimer) clearTimeout(hoopsterAttackTimer);
  if (hoopsterLoopTimer) clearTimeout(hoopsterLoopTimer);

  cakeBearDangerTimer = null;
  zordDangerTimer = null;
  zordStageTimer = null;
  hoopsterAttackTimer = null;

  cakeBearStage = 0;
  cakeBearSide = Math.random() < 0.5 ? 'left' : 'right';
  zordActive = false;
  zordOnCooldown = false;
  zordInfected = false;
  activePopupsCount = 0;

  const container = document.getElementById('popup-container');
  if (container) container.innerHTML = '';
  
  const zordElem = document.getElementById('zord');
  if (zordElem) zordElem.classList.add('hidden');
  
  hideHoopster();
  updateCakeBearVisuals();
  deactivateJackieyQuietly();
}

function startMonsterLoopsForNight() {
  const config = NIGHT_SETTINGS[currentNight];

  if (config.cakeBearSpeed) {
    monsterInterval = setInterval(() => {
      if (cakeBearStage < maxStage && !gameOver) {
        cakeBearStage++;
        updateCakeBearVisuals();
        playFootsteps();
        if (cakeBearStage === maxStage) {
          clearTimeout(cakeBearDangerTimer);
          cakeBearDangerTimer = setTimeout(() => {
            if (cakeBearStage === maxStage && !gameOver) {
              triggerJumpscare('Cake Bear');
            }
          }, 5000);
        }
      }
    }, config.cakeBearSpeed);
  }

  if (config.jackieySpeed) {
    scheduleJackieyActivation(config.jackieySpeed);
  }

  if (config.zordActive) {
    scheduleZordHallwaySpawn(config.zordHallwayInterval);
  }

  if (config.hoopsterActive) {
    scheduleHoopsterSpawn(10000);
  }
}

// CAKE BEAR
function updateCakeBearVisuals() {
  const bearElem = document.getElementById('cake-bear');
  if (!bearElem) return;
  bearElem.className = `stage-${cakeBearStage} side-${cakeBearSide}`;

  const hasSides = cakeBearStage === 2 || cakeBearStage === 3;
  const key = hasSides ? `${cakeBearStage}-${cakeBearSide}` : `${cakeBearStage}`;
  bearElem.style.backgroundImage = `url('${ASSETS.cakeBear[key]}')`;
}

function pushCakeBearBack() {
  if (currentScreen !== 'hallway' || gameOver) return;
  if (cakeBearStage > 0) {
    if (cakeBearStage === maxStage && cakeBearDangerTimer) {
      clearTimeout(cakeBearDangerTimer);
      cakeBearDangerTimer = null;
    }
    cakeBearStage--;
    updateCakeBearVisuals();
  }
}

// HOOPSTER
function scheduleHoopsterSpawn(delay) {
  hoopsterLoopTimer = setTimeout(() => {
    if (!isHoopsterPresent && !gameOver) {
      if (Math.random() < 0.6) {
        spawnHoopster();
      } else {
        scheduleHoopsterSpawn(5000);
      }
    }
  }, delay);
}

function setHoopsterSprite(url) {
  const hoopsterElem = document.getElementById('hoopster');
  if (hoopsterElem) hoopsterElem.style.backgroundImage = `url('${url}')`;
}

function clearHoopsterTimers() {
  clearTimeout(hoopsterEnterTimer);
  clearTimeout(hoopsterExitTimer);
  clearTimeout(hoopsterHideTimer);
}

function spawnHoopster() {
  if (gameOver) return;
  isHoopsterPresent = true;
  hoopsterHits = 0;
  const screens = ['table', 'cards', 'hallway'];
  hoopsterTargetScreen = screens[Math.floor(Math.random() * screens.length)];
  
  hoopsterClicksLeft = currentNight >= 4 ? 4 : 3;

  updateHoopsterScreenPosition();

  // Entrada: pula na tela (sobe) e pousa no chão
  clearHoopsterTimers();
  const hoopsterElem = document.getElementById('hoopster');
  hoopsterElem.classList.remove('hidden', 'hoopster-exit', 'hoopster-enter');
  setHoopsterSprite(ASSETS.hoopster.enter);
  void hoopsterElem.offsetWidth;
  hoopsterElem.classList.add('hoopster-enter');

  hoopsterEnterTimer = setTimeout(() => {
    hoopsterElem.classList.remove('hoopster-enter');
    // se já levou hit durante a entrada, mantém o sprite de "machucado"
    if (isHoopsterPresent && hoopsterHits === 0) setHoopsterSprite(ASSETS.hoopster.idle);
  }, HOOPSTER_ENTER_MS);

  hopSound.currentTime = 0;
  hopSound.play().catch(e => {});

  let attackTime = (currentNight >= 4 ? 7000 : 8000);
  if (currentScreen === hoopsterTargetScreen) attackTime += 4000;

  clearTimeout(hoopsterAttackTimer);
  hoopsterAttackTimer = setTimeout(() => {
    if (isHoopsterPresent && !gameOver) triggerJumpscare('Hoopster');
  }, attackTime);
}

function updateHoopsterScreenPosition() {
  const hoopsterElem = document.getElementById('hoopster');
  if (!isHoopsterPresent || !hoopsterElem) return;


  const screenIndex = SCREEN_ORDER.indexOf(hoopsterTargetScreen);
  const offset = screenIndex * 100 + 44.53125;

  hoopsterElem.style.left = `${offset}vw`;
}

function clickHoopster() {
  if (currentScreen !== hoopsterTargetScreen || !isHoopsterPresent || gameOver) return;

  hoopsterClicksLeft--;
  hoopsterHits++;

  // 1° hit = sprite 1, 2° hit = sprite 2, 3° hit (e além) = sprite 3
  const hurtSprites = ASSETS.hoopster.hurt;
  setHoopsterSprite(hurtSprites[Math.min(hoopsterHits, hurtSprites.length) - 1]);

  if (hoopsterClicksLeft <= 0) defeatHoopster();
}

// Derrotado: pula para cima e sai da tela (inverso da entrada)
function defeatHoopster() {
  isHoopsterPresent = false;   // não pode mais ser clicado nem atacar
  if (hoopsterAttackTimer) clearTimeout(hoopsterAttackTimer);
  clearHoopsterTimers();

  const config = NIGHT_SETTINGS[currentNight];
  scheduleHoopsterSpawn(config.hoopsterCooldown || 25000);

  const hoopsterElem = document.getElementById('hoopster');
  hoopsterExitTimer = setTimeout(() => {
    hoopsterElem.classList.remove('hoopster-enter');
    setHoopsterSprite(ASSETS.hoopster.exit);
    void hoopsterElem.offsetWidth;
    hoopsterElem.classList.add('hoopster-exit');

    hoopsterHideTimer = setTimeout(() => {
      hoopsterElem.classList.add('hidden');
      hoopsterElem.classList.remove('hoopster-exit');
    }, HOOPSTER_EXIT_MS);
  }, HOOPSTER_DEFEAT_PAUSE_MS);
}

function hideHoopster() {
  isHoopsterPresent = false;
  clearHoopsterTimers();
  const hoopsterElem = document.getElementById('hoopster');
  if (hoopsterElem) {
    hoopsterElem.classList.remove('hoopster-enter', 'hoopster-exit');
    hoopsterElem.classList.add('hidden');
  }
}

// ZORD
function scheduleZordHallwaySpawn(interval) {
  zordHallwayTimer = setTimeout(() => {
    if (!zordActive && !zordOnCooldown && !zordInfected && !gameOver) {
      spawnZordHallway();
    }
  }, interval);
}

function spawnZordHallway() {
  if (gameOver) return;
  const zordElem = document.getElementById('zord');
  zordSide = cakeBearSide === 'left' ? 'right' : 'left';
  zordStage = 1;                       // começa na porta de trás
  updateZordVisuals();
  zordElem.classList.remove('hidden');
  zordActive = true;

  // depois de um tempo ele chega na porta da frente...
  clearTimeout(zordStageTimer);
  zordStageTimer = setTimeout(() => {
    if (zordActive && !gameOver) {
      zordStage = 2;
      updateZordVisuals();
    }
  }, ZORD_STAGE_MS);

  // ...e se ninguém clicar nele, infecta o computador
  clearTimeout(zordDangerTimer);
  zordDangerTimer = setTimeout(() => {
    if (zordActive && !zordInfected && !gameOver) {
      hideZord();
      startVirusInfection();
    }
  }, ZORD_STAGE_MS * 2);
}

function updateZordVisuals() {
  const zordElem = document.getElementById('zord');
  if (!zordElem) return;
  const wasHidden = zordElem.classList.contains('hidden');
  zordElem.className = `stage-${zordStage} pos-${zordSide}`;
  if (wasHidden) zordElem.classList.add('hidden');
  zordElem.style.backgroundImage = `url('${ASSETS.zord[`${zordStage}-${zordSide}`]}')`;
}

function stopZord() {
  if (currentScreen !== 'hallway' || !zordActive || gameOver) return;
  if (zordDangerTimer) { clearTimeout(zordDangerTimer); zordDangerTimer = null; }
  if (zordStageTimer) { clearTimeout(zordStageTimer); zordStageTimer = null; }

  hideZord();
  zordOnCooldown = true;
  const config = NIGHT_SETTINGS[currentNight];
  setTimeout(() => {
    zordOnCooldown = false;
    if (!gameOver) scheduleZordHallwaySpawn(config.zordHallwayInterval);
  }, config.zordDelay);
}

function hideZord() {
  zordActive = false;
  const zordElem = document.getElementById('zord');
  if (zordElem) zordElem.classList.add('hidden');
}

function startVirusInfection() {
  if (gameOver) return;
  zordInfected = true;
  const config = NIGHT_SETTINGS[currentNight];
  spawnPopup();
  if (popupInterval) clearInterval(popupInterval);
  popupInterval = setInterval(() => { 
    if (!gameOver) spawnPopup(); 
  }, config.popInterval);
}

function spawnPopup() {
  if (activePopupsCount >= 6 || gameOver) return;
  activePopupsCount++;
  const container = document.getElementById('popup-container');
  const popup = document.createElement('div');
  popup.className = 'game-popup';
  popup.style.left = `${Math.floor(Math.random() * 65)}%`;
  popup.style.top = `${Math.floor(Math.random() * 72)}%`;

  // sorteia um dos 6 anúncios (evita repetir os que já estão na tela)
  const allAds = ASSETS.popupAds.map((_, i) => i);
  const freeAds = allAds.filter(i => !container.querySelector(`.game-popup[data-ad="${i}"]`));
  const pool = freeAds.length ? freeAds : allAds;
  const adIndex = pool[Math.floor(Math.random() * pool.length)];
  popup.dataset.ad = adIndex;

  popup.innerHTML = `
    <div class="popup-header"><button class="popup-close-btn" onclick="closePopup(this)">X</button></div>
    <div class="popup-body"><img src="${ASSETS.popupAds[adIndex]}" alt="" draggable="false"></div>
  `;
  container.appendChild(popup);

  if (activePopupsCount >= 6) {
    setTimeout(() => { if (!gameOver) triggerJumpscare('Zord (Virus Overload)'); }, 500);
  }
}

function closePopup(btnElem) {
  const popup = btnElem.closest('.game-popup');
  if (popup) {
    popup.remove();
    activePopupsCount = Math.max(0, activePopupsCount - 1);
  }
}

// JACKIEY/JACKY
function scheduleJackieyActivation(interval) {
  if (jackieyTimer) clearTimeout(jackieyTimer);
  jackieyTimer = setTimeout(() => { if (!gameOver) activateJackiey(interval); }, interval);
}

function activateJackiey(interval) {
  if (isJackieyActive || gameOver) return;
  isJackieyActive = true;

  document.getElementById('table-screen').classList.add('jackiey-active');
  jackieyLaughSound.currentTime = 0;
  jackieyLaughSound.play().catch(e => {});

  generatePuzzle();
  
  if (jackieyAttackTimeout) clearTimeout(jackieyAttackTimeout);
  jackieyAttackTimeout = setTimeout(() => {
    if (isJackieyActive && !gameOver) triggerJumpscare('Jackiey');
  }, 25000);
}

function deactivateJackieyQuietly() {
  isJackieyActive = false;
  jackieyLaughSound.pause();
  jackieyLaughSound.currentTime = 0;
  
  const tableElem = document.getElementById('table-screen');
  if (tableElem) tableElem.classList.remove('jackiey-active');
  
  const clueArea = document.getElementById('clue-spawn-area');
  if (clueArea) clueArea.innerHTML = '';

  for (let i = 0; i < 4; i++) {
    const slot = document.getElementById(`slot-${i}`);
    if (slot) { slot.textContent = '_'; slot.style.color = '#fff'; }
  }

  const codeInput = document.getElementById('code-input');
  if (codeInput) { codeInput.value = ''; codeInput.disabled = true; }
  const btn = document.getElementById('submit-code-btn');
  if (btn) btn.disabled = true;
}

function deactivateJackiey() {
  if (jackieyAttackTimeout) clearTimeout(jackieyAttackTimeout);
  deactivateJackieyQuietly();
  
  const config = NIGHT_SETTINGS[currentNight];
  if (config.jackieySpeed && !gameOver) {
    scheduleJackieyActivation(config.jackieySpeed);
  }
}

const AVAILABLE_COLORS = [
  { name: 'red', hex: '#ff4444' }, { name: 'green', hex: '#44ff44' },
  { name: 'blue', hex: '#4488ff' }, { name: 'yellow', hex: '#ffff44' }
];

function generatePuzzle() {
  secretCode = [];
  const clueArea = document.getElementById('clue-spawn-area');
  clueArea.innerHTML = '';
  const shuffledColors = [...AVAILABLE_COLORS].sort(() => 0.5 - Math.random()).slice(0, 4);

  shuffledColors.forEach((colorObj, idx) => {
    const slot = document.getElementById(`slot-${idx}`);
    if (slot) {
      slot.textContent = '_';
      slot.style.color = colorObj.hex;
    }
    const digit = Math.floor(Math.random() * 10);
    secretCode.push(digit);
    spawnClueNumber(digit, colorObj.hex);
  });

  const codeInput = document.getElementById('code-input');
  codeInput.value = '';
  codeInput.disabled = false;
  document.getElementById('submit-code-btn').disabled = false;
  if (currentScreen === 'table') codeInput.focus({ preventScroll: true });
}

function spawnClueNumber(digit, colorHex) {
  const clueArea = document.getElementById('clue-spawn-area');
  const numElem = document.createElement('div');
  numElem.className = 'clue-number';
  numElem.textContent = digit;
  numElem.style.color = colorHex;


  // área da TV em % da área das pistas (os dois estão no mesmo palco, então a conta é estável)
  const areaRect = clueArea.getBoundingClientRect();
  const tvRect = document.getElementById('tv-screen').getBoundingClientRect();
  const tvLeft   = (tvRect.left   - areaRect.left) / areaRect.width  * 100 - 6;
  const tvRight  = (tvRect.right  - areaRect.left) / areaRect.width  * 100 + 2;
  const tvTop    = (tvRect.top    - areaRect.top)  / areaRect.height * 100 - 10;
  const tvBottom = (tvRect.bottom - areaRect.top)  / areaRect.height * 100 + 2;

  let posX, posY, validPosition = false, attempts = 0;
  while (!validPosition && attempts < 200) {
    attempts++;
    posX = Math.floor(Math.random() * 90);
    posY = Math.floor(Math.random() * 87.5);
    const overlapsTv = posX > tvLeft && posX < tvRight && posY > tvTop && posY < tvBottom;
    if (!overlapsTv) validPosition = true;
  }

  numElem.style.left = `${posX}%`;
  numElem.style.top = `${posY}%`;
  clueArea.appendChild(numElem);
}

function submitCode() {
  if (!isJackieyActive || gameOver) return;
  const inputVal = document.getElementById('code-input').value.trim();
  if (inputVal === secretCode.join('')) {
    codeCorrectSound.currentTime = 0; codeCorrectSound.play().catch(e => {});
    deactivateJackiey();
  } else {
    codeWrongSound.currentTime = 0; codeWrongSound.play().catch(e => {});
    triggerJumpscare('Jackiey (Wrong Code)');
  }
}

//JUMPSCARE

const JUMPSCARE_BODIES = ASSETS.jumpscareBodies;
const JUMPSCARE_HEADS  = ASSETS.jumpscareHeads;


function getJumpscareCharacterKey(threatName) {
  const key = Object.keys(JUMPSCARE_HEADS).find(name => threatName.includes(name));
  return key || 'Cake Bear';
}


const SCREEN_ORDER = ['table', 'cards', 'hallway'];

function getMonsterScreen(threatName) {
  if (threatName.includes('Hoopster')) return hoopsterTargetScreen;
  if (threatName.includes('Jackiey')) return 'table';
  if (threatName.includes('Cake Bear')) return 'hallway';
  return 'cards'; 
}

function getJumpscareOrigin(threatName) {
  const playerIndex = SCREEN_ORDER.indexOf(currentScreen);
  const monsterIndex = SCREEN_ORDER.indexOf(getMonsterScreen(threatName));
  if (playerIndex === monsterIndex) return 'center';
  return monsterIndex > playerIndex ? 'left' : 'right';
}

function triggerJumpscare(threatName) {
  if (gameOver || jumpscareActive) return;

  jumpscareActive = true;
  resetMonsterLoops();

  const jumpscareOverlay = document.getElementById('jumpscare-overlay');
  const jumpscareRig = document.getElementById('jumpscare-rig');
  const jumpscareBody = document.getElementById('jumpscare-body');
  const jumpscareHead = document.getElementById('jumpscare-head');

  jumpscareSound.currentTime = 0;
  jumpscareSound.play().catch(e => console.log('Audio wait'));

  const characterKey = getJumpscareCharacterKey(threatName);

  jumpscareBody.classList.remove('sprite-missing');
  jumpscareHead.classList.remove('sprite-missing');

  jumpscareBody.onerror = () => {
    jumpscareBody.classList.add('sprite-missing');
    console.warn(`[Jumpscare] Couldn't load body sprite at "${jumpscareBody.src}". ` +
      `Check the filename/path in JUMPSCARE_BODIES for "${characterKey}".`);
  };
  jumpscareHead.onerror = () => {
    jumpscareHead.classList.add('sprite-missing');
    console.warn(`[Jumpscare] Couldn't load head sprite at "${jumpscareHead.src}". ` +
      `Check the filename/path in JUMPSCARE_HEADS for "${characterKey}".`);
  };

  jumpscareBody.src = JUMPSCARE_BODIES[characterKey];
  jumpscareHead.src = JUMPSCARE_HEADS[characterKey];
  jumpscareRig.className = `origin-${getJumpscareOrigin(threatName)}`;
  jumpscareOverlay.classList.remove('jumpscare-approach');

  void jumpscareRig.offsetWidth; 

  jumpscareRig.classList.add('jumpscare-approach');
  jumpscareOverlay.classList.add('jumpscare-approach');
  jumpscareOverlay.classList.remove('hidden');

  setTimeout(() => {
    jumpscareOverlay.classList.add('hidden');
    jumpscareOverlay.classList.remove('jumpscare-approach');
    jumpscareRig.classList.remove('jumpscare-approach');

    if (isExtrasTest) {
      isExtrasTest = false;
      jumpscareActive = false;
      document.getElementById('extras-menu').classList.remove('hidden');
    } else {
      showGameOverScreen(threatName);
    }
  }, 1500);
}

function showGameOverScreen(threatName) {
  gameOver = true;
  jumpscareActive = false;

  document.getElementById('game-over-cause').textContent = `Killed by ${threatName} on Night ${currentNight}`;
  document.getElementById('game-over-screen').classList.remove('hidden');
}

function retryNight() {
  document.getElementById('game-over-screen').classList.add('hidden');
  setupNight(currentNight);
}

function quitToMenu() {
  gameOver = true;
  resetMonsterLoops();

  document.getElementById('game-over-screen').classList.add('hidden');
  checkSaveData();
  document.getElementById('main-menu').classList.remove('hidden');
}

// --- COOL-BOT ---
const cards = document.querySelectorAll('.memory-card');
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

const baseFrameworks = ['triangle', 'eye', 'circle', 'square', 'diamond', 'star'];
const cardSymbolPath = (name) => `assets/cards/${name}.png`;

function resetCardsForNewWave() {
  matchedPairsInWave = 0;
  lockBoard = false;
  hasFlippedCard = false;
  firstCard = null;
  secondCard = null;

  cards.forEach(card => {
    card.classList.remove('flip', 'glitch-card');
    card.dataset.isGlitch = "false";
    card.addEventListener('click', flipCard);
  });

  const isCoolBotActive = NIGHT_SETTINGS[currentNight].coolBotActive;
  let selectedFrameworks = [...baseFrameworks];

  if (isCoolBotActive) {
    const removeIndex = Math.floor(Math.random() * selectedFrameworks.length);
    selectedFrameworks.splice(removeIndex, 1);
    targetPairsInCurrentWave = 5; 
  } else {
    targetPairsInCurrentWave = 6; 
  }

 
  let cardPool = [];
  selectedFrameworks.forEach(fw => {
    cardPool.push(fw, fw);
  });

  if (isCoolBotActive) {
    cardPool.push('glitch_0', 'glitch_1');
  }

  
  cardPool.sort(() => 0.5 - Math.random());

  cards.forEach((card, index) => {
    if (index < cardPool.length) {
      const value = cardPool[index];
      const frontFace = card.querySelector('.front-face');
      card.style.display = 'block';

      if (value.startsWith('glitch_')) {
        card.dataset.isGlitch = "true";
        card.dataset.framework = value;
        card.classList.add('glitch-card');
        frontFace.innerHTML = `<img class="glitch-symbol" src="${ASSETS.coolBot.cardSymbol}" alt="" draggable="false">`;
      } else {
        card.dataset.isGlitch = "false";
        card.dataset.framework = value;
        frontFace.innerHTML = `<img class="card-symbol" src="${cardSymbolPath(value)}" alt="${value}" draggable="false">`;
      }
    } else {
      card.style.display = 'none';
    }
  });
}

function flipCard() {
  if (currentScreen !== 'cards' || lockBoard || this === firstCard || gameOver) return;

  this.classList.add('flip');

  if (this.dataset.isGlitch === "true") {
    glitchErrorSound.currentTime = 0;
    glitchErrorSound.play().catch(e => {});

    coolBotStrikes++;
    updateStrikeDisplay();

    if (firstCard) {
      firstCard.classList.remove('flip');
    }
    resetBoard();

    if (coolBotStrikes >= 3) {
      setTimeout(() => { if (!gameOver) triggerJumpscare('Cool-Bot'); }, 500);
      return;
    }

    lockBoard = true;
    setTimeout(() => {
      resetCardsForNewWave();
    }, 600);
    return;
  }

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

function checkForMatch() {
  let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  resetBoard();

  matchedPairsInWave++;

  if (matchedPairsInWave === targetPairsInCurrentWave) {
    completeWave();
  }
}

function completeWave() {
  currentWave++;
  flashWaveProgress();

  const targetWaves = NIGHT_SETTINGS[currentNight].waves;
  if (currentWave < targetWaves) {
    setTimeout(() => { resetCardsForNewWave(); }, 1200);
  } else {

    resetMonsterLoops();
    setTimeout(() => {
      document.getElementById('memory-game-container').style.display = 'none';
      document.getElementById('clock-out-btn').classList.remove('hidden');
    }, 1200);
  }
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    if (firstCard) firstCard.classList.remove('flip');
    if (secondCard) secondCard.classList.remove('flip');
    resetBoard();
  }, 1200);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}