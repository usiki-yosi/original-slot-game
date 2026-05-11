const messages = {
  ready: "\u8a2d\u5b9a\u3092\u9078\u3093\u3067SPIN\u3002\u30dc\u30fc\u30ca\u30b9\u5f53\u9078\u3067GO!GO!\u30e9\u30f3\u30d7\u304c\u5149\u308a\u307e\u3059\u3002",
  spinning: "\u30ea\u30fc\u30eb\u56de\u8ee2\u4e2d\u3002\u5149\u3063\u3066\u3044\u308b\u9806\u756a\u306bSTOP\u3067\u304d\u307e\u3059\u3002",
  manualStop: "\u597d\u304d\u306a\u9806\u756a\u3067\u30013\u3064\u306eSTOP\u3092\u30af\u30ea\u30c3\u30af\u3002",
  manualStopLeft: (count) => `\u3042\u3068 ${count} \u3064STOP\u3067\u7d50\u679c\u8868\u793a\u3002`,
  noCredit: "CREDIT\u304c\u306a\u304f\u306a\u308a\u307e\u3057\u305f\u3002RESET\u3067\u518d\u30b9\u30bf\u30fc\u30c8\u3067\u304d\u307e\u3059\u3002",
  miss: "\u6b8b\u5ff5\u3002\u6b21\u306eSPIN\u306b\u671f\u5f85\u3057\u307e\u3057\u3087\u3046\u3002",
  nextStop: (name) => `\u6b21\u306f ${name} \u306eSTOP\u3002`,
  bonusNotice: (bonusName) => `\u30da\u30ab\u30c3! ${bonusName}\u5f53\u9078\u3002\u6b21\u30b2\u30fc\u30e0\u3067\u30dc\u30fc\u30ca\u30b9\u304c\u63c3\u3044\u307e\u3059\u3002`
};

const reelNames = ["LEFT", "CENTER", "RIGHT"];

const symbols = ["7", "BAR", "CHERRY", "REPLAY", "GRAPE"];

const symbolArt = {
  "7": `
    <svg class="symbol-art symbol-art--seven" viewBox="0 0 120 120" aria-hidden="true">
      <path class="seven-shadow" d="M27 18h72l-5 19-41 67H29l39-62H24z" />
      <path class="seven-face" d="M22 14h78l-6 22-42 69H24l40-63H18z" />
      <path class="seven-cut" d="M55 42h26L47 96H35z" />
      <path class="seven-shine" d="M32 24h45" />
    </svg>
  `,
  BAR: `
    <svg class="symbol-art symbol-art--bar" viewBox="0 0 120 120" aria-hidden="true">
      <rect class="bar-plate" x="13" y="31" width="94" height="58" rx="10" />
      <rect class="bar-inner" x="20" y="39" width="80" height="42" rx="7" />
      <text x="60" y="68" text-anchor="middle">BAR</text>
    </svg>
  `,
  CHERRY: `
    <svg class="symbol-art symbol-art--cherry" viewBox="0 0 120 120" aria-hidden="true">
      <path class="cherry-stem" d="M58 54c4-22 18-32 35-36" />
      <path class="cherry-stem" d="M61 54c-5-19-16-28-30-33" />
      <path class="cherry-leaf" d="M83 20c12-9 22-5 27 2-10 9-21 11-27-2z" />
      <circle class="cherry-fruit" cx="43" cy="73" r="25" />
      <circle class="cherry-fruit cherry-fruit--dark" cx="74" cy="78" r="25" />
      <circle class="cherry-highlight" cx="35" cy="65" r="7" />
      <circle class="cherry-highlight" cx="66" cy="69" r="7" />
    </svg>
  `,
  REPLAY: `
    <svg class="symbol-art symbol-art--replay" viewBox="0 0 120 120" aria-hidden="true">
      <circle class="replay-disc" cx="60" cy="60" r="47" />
      <path class="replay-arrow" d="M34 58a29 29 0 0 1 47-22" />
      <path class="replay-arrowhead" d="M80 24l4 24-23-7z" />
      <path class="replay-arrow" d="M86 62a29 29 0 0 1-47 22" />
      <path class="replay-arrowhead" d="M40 96l-4-24 23 7z" />
      <text x="60" y="66" text-anchor="middle">R</text>
    </svg>
  `,
  GRAPE: `
    <svg class="symbol-art symbol-art--grape" viewBox="0 0 120 120" aria-hidden="true">
      <path class="grape-stem" d="M62 32c8-14 18-20 31-20" />
      <path class="grape-leaf" d="M77 18c-3 18-17 24-31 15 8-14 19-19 31-15z" />
      <circle class="grape-ball grape-ball--one" cx="48" cy="47" r="17" />
      <circle class="grape-ball grape-ball--two" cx="72" cy="47" r="17" />
      <circle class="grape-ball grape-ball--three" cx="36" cy="69" r="17" />
      <circle class="grape-ball grape-ball--four" cx="60" cy="70" r="18" />
      <circle class="grape-ball grape-ball--five" cx="84" cy="69" r="17" />
      <circle class="grape-ball grape-ball--six" cx="50" cy="91" r="16" />
      <circle class="grape-ball grape-ball--seven" cx="72" cy="91" r="16" />
      <circle class="grape-shine" cx="42" cy="41" r="4" />
      <circle class="grape-shine" cx="66" cy="41" r="4" />
    </svg>
  `
};

const stopOrders = {
  left: [0, 1, 2],
  right: [2, 1, 0],
  center: [1, 0, 2]
};

const settingProfiles = {
  1: { payout: 97.2, big: 1 / 259.0, reg: 1 / 354.2, cherry: 1 / 33.56, cherryBonus: 1 / 611.2, replay: 1 / 7.298, grape: 1 / 6.25 },
  2: { payout: 98.2, big: 1 / 258.0, reg: 1 / 332.7, cherry: 1 / 33.47, cherryBonus: 1 / 586.2, replay: 1 / 7.298, grape: 1 / 6.20 },
  3: { payout: 99.4, big: 1 / 257.0, reg: 1 / 306.2, cherry: 1 / 33.32, cherryBonus: 1 / 538.8, replay: 1 / 7.298, grape: 1 / 6.15 },
  4: { payout: 101.6, big: 1 / 254.0, reg: 1 / 268.6, cherry: 1 / 33.15, cherryBonus: 1 / 501.7, replay: 1 / 7.298, grape: 1 / 6.07 },
  5: { payout: 103.8, big: 1 / 247.3, reg: 1 / 247.3, cherry: 1 / 33.10, cherryBonus: 1 / 475.9, replay: 1 / 7.298, grape: 1 / 6.00 },
  6: { payout: 106.5, big: 1 / 234.9, reg: 1 / 234.9, cherry: 1 / 32.97, cherryBonus: 1 / 454.1, replay: 1 / 7.298, grape: 1 / 5.92 },
  EX: { payout: "EX", big: 10 / 234.9, reg: 10 / 234.9, cherry: 1 / 32.97, cherryBonus: 10 / 454.1, replay: 1 / 7.298, grape: 1 / 5.92 }
};

const payouts = {
  bigBonus: 240,
  regBonus: 96,
  cherry: 4,
  grape: 8
};

const state = {
  credit: 100,
  bet: 3,
  reels: ["7", "BAR", "GRAPE"],
  targetReels: ["7", "BAR", "GRAPE"],
  currentOutcome: "miss",
  drawnBonus: null,
  pendingBonus: null,
  freeReplay: false,
  spinning: false,
  intervals: [],
  autoStops: [],
  stopped: [true, true, true],
  activeOrder: [0, 1, 2],
  nextOrderIndex: 0,
  lastWin: 0,
  games: 0,
  bigCount: 0,
  regCount: 0,
  machineSetting: "1",
  soundEnabled: true,
  audioContext: null
};

const els = {
  credit: document.querySelector("#credit"),
  bet: document.querySelector("#bet"),
  lastWin: document.querySelector("#lastWin"),
  games: document.querySelector("#games"),
  bigCount: document.querySelector("#bigCount"),
  regCount: document.querySelector("#regCount"),
  message: document.querySelector("#message"),
  lamp: document.querySelector("#chanceLamp"),
  spin: document.querySelector("#spinButton"),
  betDown: document.querySelector("#betDown"),
  betUp: document.querySelector("#betUp"),
  reset: document.querySelector("#resetButton"),
  sound: document.querySelector("#soundButton"),
  machineSetting: document.querySelector("#machineSetting"),
  machinePayoutValue: document.querySelector("#machinePayoutValue"),
  settingMeter: [...document.querySelectorAll(".setting-meter span")],
  stopMode: document.querySelector("#stopMode"),
  stopOrder: document.querySelector("#stopOrder"),
  reels: [...document.querySelectorAll(".reel")],
  stops: [...document.querySelectorAll(".stop-button")]
};

function isManualStopMode() {
  return els.stopMode.value === "manual";
}

function currentStopOrder() {
  if (els.stopOrder.value === "random") {
    return shuffleItems([0, 1, 2]);
  }
  return [...stopOrders[els.stopOrder.value]];
}

function buildTargetReels() {
  state.drawnBonus = null;

  if (state.pendingBonus) {
    const bonus = state.pendingBonus;
    state.pendingBonus = null;
    state.currentOutcome = bonus;
    return reelsForOutcome(bonus);
  }

  const profile = settingProfiles[state.machineSetting];
  state.currentOutcome = drawGameOutcome(profile);
  return reelsForOutcome(state.currentOutcome);
}

function drawGameOutcome(profile) {
  const bonusTotal = profile.big + profile.reg;
  const cherryBonusTotal = Math.min(profile.cherryBonus, profile.cherry);
  const cherryBig = cherryBonusTotal * (profile.big / bonusTotal);
  const cherryReg = cherryBonusTotal - cherryBig;
  const cherryOnly = Math.max(0, profile.cherry - cherryBonusTotal);
  const singleBig = Math.max(0, profile.big - cherryBig);
  const singleReg = Math.max(0, profile.reg - cherryReg);
  let roll = Math.random();

  if (roll < profile.replay) {
    return "replay";
  }
  roll -= profile.replay;

  if (roll < profile.grape) {
    return "grape";
  }
  roll -= profile.grape;

  if (roll < cherryBig) {
    state.drawnBonus = "bigBonus";
    return "cherry";
  }
  roll -= cherryBig;

  if (roll < cherryReg) {
    state.drawnBonus = "regBonus";
    return "cherry";
  }
  roll -= cherryReg;

  if (roll < cherryOnly) {
    return "cherry";
  }
  roll -= cherryOnly;

  if (roll < singleBig) {
    state.drawnBonus = "bigBonus";
    return "miss";
  }
  roll -= singleBig;

  if (roll < singleReg) {
    state.drawnBonus = "regBonus";
    return "miss";
  }

  return "miss";
}

function reelsForOutcome(type) {
  if (type === "bigBonus") {
    return ["7", "7", "7"];
  }
  if (type === "regBonus") {
    return ["7", "7", "BAR"];
  }
  if (type === "cherry") {
    return randomCherryReels();
  }
  if (type === "replay") {
    return ["REPLAY", "REPLAY", "REPLAY"];
  }
  if (type === "grape") {
    return ["GRAPE", "GRAPE", "GRAPE"];
  }
  return missReels();
}

function randomCherryReels() {
  const reels = missReels();
  reels[Math.floor(Math.random() * 3)] = "CHERRY";
  return reels;
}

function missReels() {
  return shuffleItems(["7", "BAR", "REPLAY", "GRAPE"]).slice(0, 3);
}

function shuffleItems(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function randomSpinSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function setReel(index, symbol) {
  state.reels[index] = symbol;
  const symbolEl = els.reels[index].querySelector(".symbol");
  symbolEl.innerHTML = symbolArt[symbol];
  symbolEl.dataset.kind = symbol;
  symbolEl.setAttribute("aria-label", symbol);
}

function updateUi() {
  els.credit.textContent = state.credit;
  els.bet.textContent = state.bet;
  els.lastWin.textContent = state.lastWin;
  els.games.textContent = state.games;
  els.bigCount.textContent = state.bigCount;
  els.regCount.textContent = state.regCount;
  const payoutLabel = settingProfiles[state.machineSetting].payout;
  els.machinePayoutValue.textContent = typeof payoutLabel === "number" ? `${payoutLabel}%` : payoutLabel;
  els.settingMeter.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.setting === state.machineSetting);
  });
  els.spin.disabled = state.spinning || (!state.freeReplay && state.credit < state.bet);
  els.betDown.disabled = state.spinning || state.pendingBonus || state.bet <= 1;
  els.betUp.disabled = state.spinning || state.pendingBonus || state.bet >= 3 || state.bet >= state.credit;
  els.machineSetting.disabled = state.spinning || Boolean(state.pendingBonus);
  els.stopMode.disabled = state.spinning;
  els.stopOrder.disabled = state.spinning || isManualStopMode();
}

function setMessage(text) {
  els.message.textContent = text;
}

function setLamp(on) {
  els.lamp.classList.toggle("is-on", on);
}

function ensureAudioContext() {
  if (!state.soundEnabled) {
    return null;
  }

  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) {
    return null;
  }

  if (!state.audioContext) {
    state.audioContext = new AudioContextCtor();
  }

  if (state.audioContext.state === "suspended") {
    state.audioContext.resume();
  }

  return state.audioContext;
}

function playTone(frequency, duration = 0.08, type = "square", gain = 0.05, delay = 0) {
  const ctx = ensureAudioContext();
  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const volume = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(gain, start + 0.01);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(volume);
  volume.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playNoiseBurst(duration = 0.08, gain = 0.08, delay = 0) {
  const ctx = ensureAudioContext();
  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + delay;
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < sampleCount; i += 1) {
    const fade = 1 - i / sampleCount;
    data[i] = (Math.random() * 2 - 1) * fade;
  }

  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const volume = ctx.createGain();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(620, start);
  filter.Q.setValueAtTime(5, start);
  volume.gain.setValueAtTime(gain, start);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.buffer = buffer;
  source.connect(filter);
  filter.connect(volume);
  volume.connect(ctx.destination);
  source.start(start);
  source.stop(start + duration + 0.02);
}

function playSound(name) {
  if (name === "spin") {
    playTone(180, 0.06, "sawtooth", 0.035);
    playTone(240, 0.05, "sawtooth", 0.025, 0.06);
  }
  if (name === "stop") {
    playTone(95, 0.07, "square", 0.06);
    playTone(190, 0.05, "triangle", 0.035, 0.04);
  }
  if (name === "win") {
    [440, 554, 659].forEach((freq, index) => playTone(freq, 0.12, "triangle", 0.045, index * 0.09));
  }
  if (name === "notice") {
    playNoiseBurst(0.095, 0.12);
    playTone(82, 0.13, "sawtooth", 0.08);
    playTone(164, 0.08, "square", 0.055, 0.025);
    playTone(880, 0.08, "triangle", 0.045, 0.08);
    playTone(1320, 0.07, "square", 0.035, 0.13);
  }
  if (name === "celebration") {
    [392, 523, 659, 784, 1046, 1318, 1568, 1318, 1568, 2093].forEach((freq, index) => {
      playTone(freq, 0.16, index % 2 === 0 ? "triangle" : "square", 0.06, index * 0.095);
    });
    [196, 262, 330, 392].forEach((freq, index) => {
      playTone(freq, 0.42, "sawtooth", 0.025, index * 0.19);
    });
  }
}

function triggerGakoLamp() {
  els.lamp.classList.remove("is-gako");
  window.requestAnimationFrame(() => {
    els.lamp.classList.add("is-gako");
  });
}

function updateStopButtons() {
  if (isManualStopMode()) {
    const remainingStops = state.stopped.filter((isStopped) => !isStopped).length;
    els.stops.forEach((button, index) => {
      button.querySelector(".stop-button__order").textContent = index + 1;
      button.disabled = !state.spinning || state.stopped[index];
      button.classList.toggle("is-next", state.spinning && !state.stopped[index]);
      els.reels[index].classList.toggle("is-active", state.spinning && !state.stopped[index]);
    });

    if (state.spinning) {
      setMessage(remainingStops === 3 ? messages.manualStop : messages.manualStopLeft(remainingStops));
    }
    return;
  }

  const activeReel = state.activeOrder[state.nextOrderIndex];
  els.stops.forEach((button, index) => {
    const orderNumber = state.activeOrder.indexOf(index) + 1;
    button.querySelector(".stop-button__order").textContent = orderNumber;
    button.disabled = !state.spinning || state.stopped[index] || index !== activeReel;
    button.classList.toggle("is-next", state.spinning && index === activeReel);
    els.reels[index].classList.toggle("is-active", state.spinning && index === activeReel);
  });

  if (state.spinning && activeReel !== undefined) {
    setMessage(messages.nextStop(reelNames[activeReel]));
  }
}

function startSpin() {
  if (state.spinning || (!state.freeReplay && state.credit < state.bet)) {
    return;
  }

  ensureAudioContext();
  playSound("spin");
  if (!state.freeReplay) {
    state.credit -= state.bet;
  }
  state.freeReplay = false;
  state.lastWin = 0;
  state.spinning = true;
  state.stopped = [false, false, false];
  state.activeOrder = currentStopOrder();
  state.nextOrderIndex = 0;
  state.targetReels = buildTargetReels();
  setLamp(Boolean(state.currentOutcome === "bigBonus" || state.currentOutcome === "regBonus"));
  setMessage(messages.spinning);

  state.intervals = els.reels.map((reel, index) => {
    reel.classList.add("is-spinning");
    return window.setInterval(() => {
      setReel(index, randomSpinSymbol());
    }, 64 + index * 18);
  });

  state.autoStops = isManualStopMode()
    ? []
    : state.activeOrder.map((_, index) => {
        return window.setTimeout(() => stopNextReel(), 1100 + index * 470);
      });

  updateStopButtons();
  updateUi();
}

function stopNextReel() {
  const nextReel = state.activeOrder[state.nextOrderIndex];
  if (nextReel !== undefined) {
    stopReel(nextReel);
  }
}

function stopReel(index) {
  if (!state.spinning || state.stopped[index]) {
    return;
  }

  if (!isManualStopMode()) {
    const expectedReel = state.activeOrder[state.nextOrderIndex];
    if (index !== expectedReel) {
      return;
    }
  }

  playSound("stop");
  state.stopped[index] = true;
  state.nextOrderIndex += 1;
  window.clearInterval(state.intervals[index]);
  setReel(index, state.targetReels[index]);
  els.reels[index].classList.remove("is-spinning");

  if (state.stopped.every(Boolean)) {
    finishSpin();
    return;
  }

  updateStopButtons();
}

function finishSpin() {
  state.spinning = false;
  state.autoStops.forEach((timeout) => window.clearTimeout(timeout));
  state.games += 1;

  els.reels.forEach((reel) => reel.classList.remove("is-active"));
  els.stops.forEach((button) => {
    button.disabled = true;
    button.classList.remove("is-next");
  });

  const outcome = state.currentOutcome;
  let payout = 0;

  if (outcome === "bigBonus") {
    payout = payouts.bigBonus;
    state.bigCount += 1;
    setLamp(false);
    setMessage(`BIG BONUS! ${payout} CREDIT \u7372\u5f97\u3002`);
    playSound("celebration");
  } else if (outcome === "regBonus") {
    payout = payouts.regBonus;
    state.regCount += 1;
    setLamp(false);
    setMessage(`REG BONUS! ${payout} CREDIT \u7372\u5f97\u3002`);
    playSound("celebration");
  } else if (outcome === "cherry") {
    payout = payouts.cherry;
    setMessage(`CHERRY ${payout} CREDIT \u7372\u5f97\u3002`);
    playSound("win");
  } else if (outcome === "grape") {
    payout = payouts.grape;
    setMessage(`GRAPE ${payout} CREDIT \u7372\u5f97\u3002`);
    playSound("win");
  } else if (outcome === "replay") {
    state.freeReplay = true;
    setMessage("REPLAY\u3002\u6b21\u30b2\u30fc\u30e0\u306f\u518d\u30d7\u30ec\u30a4\u3067\u304d\u307e\u3059\u3002");
    playSound("win");
  } else if (state.credit <= 0) {
    setMessage(messages.noCredit);
  } else {
    setMessage(messages.miss);
  }

  state.credit += payout;
  state.lastWin = payout;

  if (state.drawnBonus) {
    state.pendingBonus = state.drawnBonus;
    setLamp(true);
    setMessage(messages.bonusNotice(state.drawnBonus === "bigBonus" ? "BIG" : "REG"));
    triggerGakoLamp();
    playSound("notice");
  }

  updateUi();
}

function changeBet(delta) {
  if (state.spinning || state.pendingBonus) {
    return;
  }

  state.bet = Math.max(1, Math.min(3, state.bet + delta, state.credit));
  updateUi();
}

function resetGame() {
  state.intervals.forEach((interval) => window.clearInterval(interval));
  state.autoStops.forEach((timeout) => window.clearTimeout(timeout));
  state.credit = 100;
  state.bet = 3;
  state.reels = ["7", "BAR", "GRAPE"];
  state.targetReels = ["7", "BAR", "GRAPE"];
  state.currentOutcome = "miss";
  state.drawnBonus = null;
  state.pendingBonus = null;
  state.freeReplay = false;
  state.spinning = false;
  state.intervals = [];
  state.autoStops = [];
  state.stopped = [true, true, true];
  state.activeOrder = [0, 1, 2];
  state.nextOrderIndex = 0;
  state.lastWin = 0;
  state.games = 0;
  state.bigCount = 0;
  state.regCount = 0;

  state.reels.forEach((symbol, index) => setReel(index, symbol));
  els.reels.forEach((reel) => {
    reel.classList.remove("is-spinning", "is-active");
  });
  els.stops.forEach((button) => {
    button.disabled = true;
    button.classList.remove("is-next");
  });
  setLamp(false);
  setMessage(messages.ready);
  updateStopButtons();
  updateUi();
}

els.spin.addEventListener("click", startSpin);
els.betDown.addEventListener("click", () => changeBet(-1));
els.betUp.addEventListener("click", () => changeBet(1));
els.reset.addEventListener("click", resetGame);
els.sound.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  els.sound.textContent = state.soundEnabled ? "SOUND ON" : "SOUND OFF";
  els.sound.classList.toggle("is-muted", !state.soundEnabled);
  els.sound.setAttribute("aria-pressed", String(state.soundEnabled));
  if (state.soundEnabled) {
    playSound("win");
  }
});
els.machineSetting.addEventListener("change", () => {
  state.machineSetting = els.machineSetting.value;
  updateUi();
});
els.stopOrder.addEventListener("change", () => {
  if (!state.spinning) {
    state.activeOrder = currentStopOrder();
    updateStopButtons();
  }
});
els.stopMode.addEventListener("change", () => {
  if (!state.spinning) {
    state.activeOrder = currentStopOrder();
    updateStopButtons();
    updateUi();
  }
});
els.stops.forEach((button) => {
  button.addEventListener("click", () => stopReel(Number(button.dataset.reel)));
});

resetGame();
