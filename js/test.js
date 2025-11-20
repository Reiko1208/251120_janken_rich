// ==========================
// 💸 moneyRain: 札束アニメーション関数
// ==========================
function moneyRain(options = {}) {
  const {
    count = 100,
    useImage = true,
    imageSrc = 'img/money.png',
    durationMin = 1800,
    durationMax = 3000,
  } = options;

  let layer = document.querySelector('.money-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'money-layer';
    document.body.appendChild(layer);
  }

  const rnd = (min, max) => Math.random() * (max - min) + min;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'money';
    el.style.backgroundImage = `url("${imageSrc}")`;

    // 左右どちらから出すか
    const startSide = Math.random() < 0.5 ? 'left' : 'right';
    const dir = startSide === 'left' ? 1 : -1;

    // 出現位置（左右どちらかの画面外）
    el.style.left = startSide === 'left' ? '-10vw' : '110vw';
    // 出現高さ（画面ほぼ全体）
    el.style.top = `${rnd(-10, 90)}vh`;

    // 終了位置や回転・時間
    el.style.setProperty('--xEnd', `${rnd(20, 80) * dir}vw`);
    el.style.setProperty('--rot', `${rnd(-30, 30) * dir}deg`);
    el.style.setProperty('--dur', `${rnd(durationMin, durationMax)}ms`);
    el.style.setProperty('--delay', `${rnd(0, 800)}ms`);

    el.addEventListener('animationend', () => {
      el.remove();
      if (!layer.children.length) layer.remove();
    });

    layer.appendChild(el);
  }
}

// ==========================
// 🎮 じゃんけん＋ライフ制バトル
// ==========================

// 要素参照
const cpu = document.getElementById('cpu');
const text = document.getElementById('text');
const result = document.getElementById('result');
const buttons = document.querySelectorAll('img[data-sign]');
const cpusign = ['r', 's', 'p'];

// ライフ初期値
let playerLife = 5;
let masterLife = 5;

// ライフ表示エリア
const playerCards = document.getElementById('player-cards');
const masterCards = document.getElementById('master-cards');

// ==========================
// 🏦 ライフ表示 初期化
// ==========================
for (let i = 0; i < 5; i++) {
  const pCard = document.createElement('img');
  pCard.src = 'img/money.png';
  playerCards.appendChild(pCard);

  const mCard = document.createElement('img');
  mCard.src = 'img/money.png';
  masterCards.appendChild(mCard);
}

// ライフ更新関数
function updateLife() {
  [...playerCards.children].forEach((card, i) => {
    card.classList.toggle('lost', i >= playerLife);
  });
  [...masterCards.children].forEach((card, i) => {
    card.classList.toggle('lost', i >= masterLife);
  });
}

// ==========================
// 🏁 ゲーム終了オーバーレイ
// ==========================
function showGameOver(playerWon) {
  const ov = document.getElementById('gameover');
  const title = document.getElementById('gameover-title');
  if (!ov || !title) return; // 念のため

  title.textContent = playerWon ? 'YOU WIN 🎉' : 'GAME OVER 💀';
  ov.classList.remove('hidden');

  const restartBtn = document.getElementById('restart');
  if (restartBtn) {
    restartBtn.onclick = () => {
      location.reload();
    };
  }
}

// ゲーム終了判定
function checkGameOver() {
  if (playerLife === 0 || masterLife === 0) {
    setTimeout(() => {
      // masterLife が 0 ⇒ プレイヤー勝利、それ以外は負け
      showGameOver(masterLife === 0);
    }, 800);
    return true;
  }
  return false;
}

// 初期ライフ表示
updateLife();

// ==========================
// 🪨✌️🖐️ じゃんけん本体
// ==========================
buttons.forEach((button) => {
  button.onclick = (e) => {
    // ゲーム終了後は操作不可
    if (playerLife === 0 || masterLife === 0) return;

    const n = Math.floor(Math.random() * cpusign.length);
    cpu.src = 'img/' + cpusign[n] + '.png';
    cpu.classList.remove('hidden');
    text.classList.add('hidden');
    e.target.classList.add('hold');

    const match = e.target.dataset.sign + cpusign[n];
    let judge = '';

if (match[0] === match[1]) {
  // 引き分け
  text.innerText = "DRAW";
  text.className = "result-standoff";
  judge = "draw";
  
} else if (["rs", "sp", "pr"].includes(match)) {
  // 勝ち
  text.innerText = "WIN";
  text.className = "result-victory";
  judge = "win";
  
} else {
  // 負け
  text.innerText = "LOSE";
  text.className = "result-defeated";
  judge = "lose";
  
}
    // 結果反映
    if (judge === 'win') {
      masterLife--;
      moneyRain(); // 勝利アニメ
    } else if (judge === 'lose') {
      playerLife--;
    }

    updateLife();

    // ゲーム終了判定（trueならここで終了）
    if (!checkGameOver()) {
  setTimeout(() => {
    // ここでテキストは空にする
    text.innerText = '';
    cpu.classList.add('hidden');
    e.target.classList.remove('hold');
    result.innerText = '';
  }, 1500);
}
  };
});


