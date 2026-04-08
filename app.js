const storageKey = "holddown-profile";

const trackCatalog = [
  {
    id: "beginner",
    name: "Beginner Calm Set",
    duration: 9,
    description: "Recovery breathing, short relaxed holds, and a guided reset after stress.",
    instructions: "Three rounds: inhale 4, exhale 6, settle, then a short relaxed hold.",
    phases: [
      { label: "Settle in", seconds: 30 },
      { label: "Breathe down", seconds: 60 },
      { label: "Relaxed hold", seconds: 45 },
      { label: "Recovery", seconds: 45 }
    ]
  },
  {
    id: "intermediate",
    name: "Recovery Between Sets",
    duration: 12,
    description: "Train the calm reset between surf stress and the next effort window.",
    instructions: "Long exhale breathing, a moderate hold, then a fast composure reset.",
    phases: [
      { label: "Box breathing", seconds: 60 },
      { label: "CO2 build", seconds: 75 },
      { label: "Recovery window", seconds: 45 },
      { label: "Next wave focus", seconds: 30 }
    ]
  },
  {
    id: "heavy",
    name: "Heavy Surf Prep",
    duration: 16,
    description: "A conservative big-day prep flow for advanced surfers building confidence.",
    instructions: "Longer downshift, stronger hold, and disciplined recovery without chasing max times.",
    phases: [
      { label: "Downshift", seconds: 90 },
      { label: "Controlled hold", seconds: 90 },
      { label: "Surface recovery", seconds: 60 },
      { label: "Ready again", seconds: 45 }
    ]
  }
];

const simulationCatalog = [
  {
    id: "one-wave",
    name: "One-wave hold-down",
    total: 90,
    description: "A clean first scenario with turbulence, a delayed surface, and a calm reset.",
    phases: [
      { label: "Impact", seconds: 10 },
      { label: "Turbulence", seconds: 25 },
      { label: "Surface delayed", seconds: 20 },
      { label: "Recovery breathing", seconds: 20 },
      { label: "Reset for next wave", seconds: 15 }
    ]
  },
  {
    id: "two-wave",
    name: "Two-wave set",
    total: 135,
    description: "Practice composure after the first recovery when another wave is already coming.",
    phases: [
      { label: "First impact", seconds: 12 },
      { label: "First turbulence", seconds: 28 },
      { label: "Short surface", seconds: 20 },
      { label: "Second impact", seconds: 12 },
      { label: "Second turbulence", seconds: 33 },
      { label: "Final recovery", seconds: 30 }
    ]
  },
  {
    id: "long-turbulence",
    name: "Long turbulence",
    total: 150,
    description: "For experienced users preparing mentally for longer disorientation and delayed relief.",
    phases: [
      { label: "Impact", seconds: 15 },
      { label: "Long turbulence", seconds: 50 },
      { label: "No clear surface", seconds: 30 },
      { label: "Recovery", seconds: 35 },
      { label: "Composure reset", seconds: 20 }
    ]
  }
];

const defaultProfile = {
  experience: "beginner",
  waveSize: "overhead",
  confidence: 6,
  hold: 45,
  goal: "recovery",
  streak: 4,
  longestHold: 92,
  recoveryScore: 78,
  confidenceTrend: [4, 5, 5, 6, 6, 7, 7],
  history: [
    { kind: "training", name: "Beginner Calm Set", duration: 180, stamp: "Day 1" },
    { kind: "simulation", name: "One-wave hold-down", duration: 90, stamp: "Day 2" }
  ],
  preferences: {
    audioEnabled: true,
    hapticsEnabled: true
  }
};

const state = {
  profile: loadProfile(),
  selectedTrackId: "intermediate",
  selectedSimulationId: "one-wave",
  sessionTimer: null,
  simulationTimer: null,
  audioContext: null
};

const tabs = [...document.querySelectorAll(".tab")];
const screens = [...document.querySelectorAll(".screen")];
const navButtons = [...document.querySelectorAll("[data-nav-target]")];
const assessmentForm = document.getElementById("assessment-form");
const trackList = document.getElementById("track-list");
const simulationList = document.getElementById("simulation-list");
const toggleAudioButton = document.getElementById("toggle-audio");
const toggleHapticsButton = document.getElementById("toggle-haptics");

function cloneDefaultProfile() {
  return JSON.parse(JSON.stringify(defaultProfile));
}

function loadProfile() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    return cloneDefaultProfile();
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...cloneDefaultProfile(),
      ...parsed,
      history: Array.isArray(parsed.history) ? parsed.history : [...defaultProfile.history],
      preferences: {
        ...defaultProfile.preferences,
        ...(parsed.preferences ?? {})
      }
    };
  } catch {
    return cloneDefaultProfile();
  }
}

function saveProfile() {
  localStorage.setItem(storageKey, JSON.stringify(state.profile));
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.max(0, totalSeconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatShort(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function currentTrack() {
  return trackCatalog.find((track) => track.id === state.selectedTrackId) ?? trackCatalog[1];
}

function currentSimulation() {
  return simulationCatalog.find((item) => item.id === state.selectedSimulationId) ?? simulationCatalog[0];
}

function deriveTrackFromProfile() {
  if (state.profile.experience === "advanced" || state.profile.waveSize === "heavy") {
    state.selectedTrackId = "heavy";
    return;
  }

  if (state.profile.experience === "intermediate" || state.profile.goal === "recovery") {
    state.selectedTrackId = "intermediate";
    return;
  }

  state.selectedTrackId = "beginner";
}

function activateScreen(screenId) {
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.screen === screenId));
  screens.forEach((screen) => screen.classList.toggle("is-active", screen.id === `screen-${screenId}`));
}

function renderGoalChips() {
  const goals = [
    `Goal: ${goalLabel(state.profile.goal)}`,
    `Wave zone: ${waveLabel(state.profile.waveSize)}`,
    `Level: ${capitalize(state.profile.experience)}`
  ];

  document.getElementById("goal-chips").innerHTML = goals
    .map((goal) => `<div class="chip">${goal}</div>`)
    .join("");
}

function renderPlanSummary() {
  const track = currentTrack();
  const profile = state.profile;
  const badge = profile.confidence >= 7 ? "Dialed in" : "Moderate";
  const headline =
    profile.goal === "calm"
      ? "Built for calmer overhead sessions"
      : profile.goal === "bigger"
        ? "Built for stepping into bigger days"
        : "Built for faster recovery between sets";

  document.getElementById("plan-headline").textContent = headline;
  document.getElementById("plan-badge").textContent = badge;
  document.getElementById("plan-copy").textContent =
    `${track.name} is your lead session right now, tuned around a comfortable ${formatShort(profile.hold)} hold and a ${profile.confidence}/10 confidence baseline.`;

  const chips = [
    `Start track: ${track.name}`,
    `Confidence: ${profile.confidence}/10`,
    `Comfort hold: ${formatShort(profile.hold)}`
  ];

  document.getElementById("plan-chips").innerHTML = chips
    .map((chip) => `<div class="chip">${chip}</div>`)
    .join("");
}

function renderHistory(containerId, limit) {
  const container = document.getElementById(containerId);
  const items = state.profile.history.slice(0, limit);

  if (items.length === 0) {
    container.innerHTML = `<div class="stack__item"><strong>No sessions yet</strong><p>Your first training rep will show up here.</p></div>`;
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
        <div class="stack__item">
          <span class="stack__meta">${item.kind === "simulation" ? "Simulation" : "Training"}</span>
          <strong>${item.name}</strong>
          <p>${item.stamp} · ${formatShort(item.duration)}</p>
        </div>
      `
    )
    .join("");
}

function renderHome() {
  const profile = state.profile;
  const track = currentTrack();
  document.getElementById("home-track").textContent = capitalize(profile.experience);
  document.getElementById("home-track-copy").textContent = track.description;
  document.getElementById("home-hold").textContent = formatShort(profile.hold);
  document.getElementById("home-confidence").textContent = `${profile.confidence} / 10`;
  document.getElementById("focus-title").textContent = track.name;
  document.getElementById("ring-label").textContent = `${track.duration}:00`;
  document.getElementById("today-plan-title").textContent = track.name;
  document.getElementById("today-plan-duration").textContent = `${track.duration} min`;
  document.getElementById("today-plan-description").textContent = track.description;
  document.getElementById("history-count").textContent = `${state.profile.history.length} sessions`;
  renderGoalChips();
  renderPlanSummary();
  renderHistory("history-preview", 3);
}

function renderTracks() {
  trackList.innerHTML = trackCatalog
    .map(
      (track) => `
        <button class="stack__item ${track.id === state.selectedTrackId ? "is-selected" : ""}" data-track-id="${track.id}">
          <span class="stack__meta">${track.duration} minute guided track</span>
          <strong>${track.name}</strong>
          <p>${track.description}</p>
        </button>
      `
    )
    .join("");

  const track = currentTrack();
  document.getElementById("session-title").textContent = track.name;
  document.getElementById("session-length").textContent = `${track.duration} min`;
  document.getElementById("session-instructions").textContent = track.instructions;
  document.getElementById("session-time").textContent = formatTime(totalDuration(track.phases));
  document.getElementById("session-phase").textContent = "Ready";
}

function renderSimulations() {
  simulationList.innerHTML = simulationCatalog
    .map(
      (item) => `
        <button class="stack__item ${item.id === state.selectedSimulationId ? "is-selected" : ""}" data-simulation-id="${item.id}">
          <span class="stack__meta">${formatShort(item.total)} scenario</span>
          <strong>${item.name}</strong>
          <p>${item.description}</p>
        </button>
      `
    )
    .join("");

  const simulation = currentSimulation();
  document.getElementById("simulation-description").textContent = simulation.description;
  document.getElementById("simulation-time").textContent = formatTime(simulation.total);
  document.getElementById("simulation-phase").textContent = "Ready";
}

function renderProgress() {
  const profile = state.profile;
  document.getElementById("stat-longest").textContent = formatShort(profile.longestHold);
  document.getElementById("stat-recovery").textContent = `${profile.recoveryScore}%`;
  document.getElementById("stat-streak").textContent = `${profile.streak} days`;
  document.getElementById("readiness-pill").textContent = profile.confidence >= 7 ? "Building" : "Moderate";
  document.getElementById("history-total").textContent = `${profile.history.length} logged`;

  document.getElementById("confidence-bars").innerHTML = profile.confidenceTrend
    .map(
      (value, index) => `
        <div class="bar" style="height:${value * 18}px">
          <span>D${index + 1}</span>
        </div>
      `
    )
    .join("");

  renderHistory("history-list", 8);
}

function renderPreferences() {
  const { audioEnabled, hapticsEnabled } = state.profile.preferences;
  document.getElementById("audio-status").textContent = audioEnabled ? "Audio on" : "Audio off";
  document.getElementById("toggle-audio-value").textContent = audioEnabled ? "On" : "Off";
  document.getElementById("toggle-haptics-value").textContent = hapticsEnabled ? "On" : "Off";
  toggleAudioButton.classList.toggle("is-on", audioEnabled);
  toggleHapticsButton.classList.toggle("is-on", hapticsEnabled);
}

function hydrateForm() {
  assessmentForm.elements.experience.value = state.profile.experience;
  assessmentForm.elements.waveSize.value = state.profile.waveSize;
  assessmentForm.elements.confidence.value = state.profile.confidence;
  assessmentForm.elements.hold.value = String(state.profile.hold);
  assessmentForm.elements.goal.value = state.profile.goal;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function goalLabel(goal) {
  if (goal === "calm") return "Stay calmer in overhead surf";
  if (goal === "bigger") return "Prepare for bigger days";
  return "Improve recovery between sets";
}

function waveLabel(size) {
  if (size === "small") return "Waist to chest high";
  if (size === "heavy") return "Double overhead and heavier";
  return "Overhead";
}

function totalDuration(phases) {
  return phases.reduce((sum, phase) => sum + phase.seconds, 0);
}

function dayStamp() {
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date());
}

function unlockAudio() {
  if (!window.AudioContext && !window.webkitAudioContext) {
    return;
  }

  if (!state.audioContext) {
    const AudioContextCtor = window.AudioContext ?? window.webkitAudioContext;
    state.audioContext = new AudioContextCtor();
  }

  if (state.audioContext.state === "suspended") {
    state.audioContext.resume().catch(() => {});
  }
}

function speakCue(message, variant = "training") {
  if (!state.profile.preferences.audioEnabled) {
    return;
  }

  unlockAudio();

  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = variant === "simulation" ? 0.92 : 0.98;
    utterance.pitch = variant === "simulation" ? 0.72 : 0.92;
    utterance.volume = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    return;
  }

  toneCue(variant === "simulation" ? 220 : 320);
}

function toneCue(frequency) {
  if (!state.profile.preferences.audioEnabled || !state.audioContext) {
    return;
  }

  const oscillator = state.audioContext.createOscillator();
  const gain = state.audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, state.audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, state.audioContext.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, state.audioContext.currentTime + 0.28);
  oscillator.connect(gain);
  gain.connect(state.audioContext.destination);
  oscillator.start();
  oscillator.stop(state.audioContext.currentTime + 0.3);
}

function pulseFeedback() {
  if (state.profile.preferences.hapticsEnabled && navigator.vibrate) {
    navigator.vibrate([120, 80, 120]);
  }
}

function runSequence(phases, onTick, onDone, variant) {
  let phaseIndex = 0;
  let remaining = phases[0].seconds;
  let totalRemaining = totalDuration(phases);

  speakCue(phases[0].label, variant);
  onTick({ phase: phases[0].label, remaining, totalRemaining });

  return window.setInterval(() => {
    remaining -= 1;
    totalRemaining -= 1;

    if (remaining <= 0) {
      phaseIndex += 1;
      if (phaseIndex >= phases.length) {
        onDone();
        return;
      }

      remaining = phases[phaseIndex].seconds;
      pulseFeedback();
      speakCue(phases[phaseIndex].label, variant);
    }

    onTick({
      phase: phases[Math.min(phaseIndex, phases.length - 1)].label,
      remaining,
      totalRemaining
    });
  }, 1000);
}

function logHistory(kind, name, duration) {
  state.profile.history = [
    { kind, name, duration, stamp: dayStamp() },
    ...state.profile.history
  ].slice(0, 12);
}

function startTrainingSession() {
  resetTrainingSession();
  const track = currentTrack();
  const sessionTime = document.getElementById("session-time");
  const sessionPhase = document.getElementById("session-phase");

  speakCue(`Starting ${track.name}`, "training");
  state.sessionTimer = runSequence(
    track.phases,
    ({ phase, totalRemaining }) => {
      sessionTime.textContent = formatTime(totalRemaining);
      sessionPhase.textContent = phase;
    },
    () => {
      resetTrainingSession(false);
      sessionPhase.textContent = "Complete";
      sessionTime.textContent = "00:00";
      speakCue("Session complete. Recover and reset.", "training");
      completeSession({
        kind: "training",
        name: track.name,
        duration: totalDuration(track.phases),
        confidenceBoost: 1,
        recoveryBoost: 2,
        longestBoost: 6
      });
    },
    "training"
  );
}

function resetTrainingSession(update = true) {
  if (state.sessionTimer) {
    window.clearInterval(state.sessionTimer);
    state.sessionTimer = null;
  }

  if (update) {
    renderTracks();
  }
}

function startSimulation() {
  resetSimulation();
  const simulation = currentSimulation();
  const simulationTime = document.getElementById("simulation-time");
  const simulationPhase = document.getElementById("simulation-phase");

  speakCue(`Starting ${simulation.name}`, "simulation");
  state.simulationTimer = runSequence(
    simulation.phases,
    ({ phase, totalRemaining }) => {
      simulationTime.textContent = formatTime(totalRemaining);
      simulationPhase.textContent = phase;
    },
    () => {
      resetSimulation(false);
      simulationPhase.textContent = "Complete";
      simulationTime.textContent = "00:00";
      speakCue("Simulation complete. Easy breaths and reset.", "simulation");
      completeSession({
        kind: "simulation",
        name: simulation.name,
        duration: simulation.total,
        confidenceBoost: 1,
        recoveryBoost: 3,
        longestBoost: 12
      });
    },
    "simulation"
  );
}

function resetSimulation(update = true) {
  if (state.simulationTimer) {
    window.clearInterval(state.simulationTimer);
    state.simulationTimer = null;
  }

  if (update) {
    renderSimulations();
  }
}

function completeSession({ kind, name, duration, confidenceBoost, recoveryBoost, longestBoost }) {
  state.profile.streak += 1;
  state.profile.recoveryScore = Math.min(99, state.profile.recoveryScore + recoveryBoost);
  state.profile.longestHold = Math.max(state.profile.longestHold, state.profile.hold + longestBoost);
  const nextConfidence = Math.min(10, state.profile.confidence + confidenceBoost);
  state.profile.confidence = nextConfidence;
  state.profile.confidenceTrend = [...state.profile.confidenceTrend.slice(-6), nextConfidence];
  logHistory(kind, name, duration);
  saveProfile();
  renderAll();
}

function renderAll() {
  deriveTrackFromProfile();
  hydrateForm();
  renderHome();
  renderTracks();
  renderSimulations();
  renderProgress();
  renderPreferences();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => activateScreen(tab.dataset.screen));
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => activateScreen(button.dataset.navTarget));
});

assessmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(assessmentForm);
  state.profile = {
    ...state.profile,
    experience: formData.get("experience"),
    waveSize: formData.get("waveSize"),
    confidence: Number(formData.get("confidence")),
    hold: Number(formData.get("hold")),
    goal: formData.get("goal")
  };
  saveProfile();
  renderAll();
  activateScreen("home");
});

trackList.addEventListener("click", (event) => {
  const item = event.target.closest("[data-track-id]");
  if (!item) return;
  state.selectedTrackId = item.dataset.trackId;
  renderTracks();
  renderHome();
});

simulationList.addEventListener("click", (event) => {
  const item = event.target.closest("[data-simulation-id]");
  if (!item) return;
  state.selectedSimulationId = item.dataset.simulationId;
  renderSimulations();
});

toggleAudioButton.addEventListener("click", () => {
  state.profile.preferences.audioEnabled = !state.profile.preferences.audioEnabled;
  saveProfile();
  renderPreferences();

  if (state.profile.preferences.audioEnabled) {
    speakCue("Guided audio on", "training");
  } else if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

toggleHapticsButton.addEventListener("click", () => {
  state.profile.preferences.hapticsEnabled = !state.profile.preferences.hapticsEnabled;
  saveProfile();
  renderPreferences();
  pulseFeedback();
});

document.getElementById("start-session").addEventListener("click", startTrainingSession);
document.getElementById("reset-session").addEventListener("click", () => resetTrainingSession(true));
document.getElementById("start-simulation").addEventListener("click", startSimulation);
document.getElementById("reset-simulation").addEventListener("click", () => resetSimulation(true));

renderAll();
