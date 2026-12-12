// ===== Planet data: each planet = one study time =====
const PLANETS = {
  moon:   { name: "Moon",   focus: 25, rest: 5,  km: 384400,     color: "#6b6760" },
  mars:   { name: "Mars",   focus: 45, rest: 5, km: 225000000,  color: "#c2452c" },
  saturn: { name: "Saturn", focus: 60, rest: 10, km: 1400000000, color: "#b7800f" }
};
// Tips shown during rest (one is picked at random)
const REST_TIPS = [
  "drink a glass of water 💧",
  "stand up and stretch",
  "look far away for 20 seconds 👀",
  "take 5 deep breaths",
  "walk around for a minute"
];

// ===== Storage keys =====
const STORAGE_KEY = "voyageSessions"; // finished missions
const GOAL_KEY = "voyageGoal";        // daily goal (minutes)
const NAME_KEY = "voyageName";        // last passenger name

// ===== State =====
let planet = "moon";      // chosen planet
let mode = "focus";       // "focus" or "rest"
let totalSeconds = 0;
let secondsLeft = 0;
let endTime = null;       // time (ms) when the timer should end
let intervalId = null;    // null = paused

const $ = id => document.getElementById(id);
const orbitPath = $("orbitPath");
const rocket = $("rocket");

// ================= 1. Pages =================
function showPage(pageId) {
  stopTimer();
  $("flight").classList.remove("active");
  $("space").style.display = "flex";

  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $(pageId).classList.add("active");
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.page === pageId));

  if (pageId === "launch") showStep("step1");
  if (pageId === "passport") renderPassport();
}

function showStep(stepId) {
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  $(stepId).classList.add("active");
  if (stepId === "step2") {
    updatePass();
    ($("nameInput").value ? $("taskInput") : $("nameInput")).focus();
  }
}

document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => showPage(t.dataset.page)));
$("toStep2").addEventListener("click", () => showStep("step2"));
$("backBtn").addEventListener("click", () => showStep("step1"));

// ================= 2. Choose planet & boarding pass =================
document.querySelectorAll(".planet").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".planet").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    planet = btn.dataset.planet;
    $("restInfo").textContent = `+ ${PLANETS[planet].rest} min rest at the space station`;
  });
  btn.addEventListener("dblclick", () => showStep("step2")); // double click = quick next
});

function updatePass() {
  const p = PLANETS[planet];
  $("passTo").textContent = p.name.toUpperCase();
  $("passTime").textContent = `${p.focus} MIN`;
  $("passFlight").textContent = "SV" + String(todaySessions().length + 1).padStart(3, "0");
}

$("nameInput").addEventListener("keydown", e => { if (e.key === "Enter") $("taskInput").focus(); });
$("taskInput").addEventListener("keydown", e => { if (e.key === "Enter") launch(); });
$("launchBtn").addEventListener("click", launch);

function launch() {
  const name = $("nameInput").value.trim();
  localStorage.setItem(NAME_KEY, name);
  $("nameText").textContent = name || "you";
  $("taskText").textContent = $("taskInput").value.trim() || "study";
  $("destPlanet").setAttribute("href", "#" + planet);

  $("space").style.display = "none";
  $("flight").classList.add("active");
  setMode("focus");
  startTimer();
}

// ================= 3. Timer =================
function formatTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}

function setMode(newMode) {
  stopTimer();
  mode = newMode;
  const p = PLANETS[planet];
  totalSeconds = (mode === "focus" ? p.focus : p.rest) * 60;
  secondsLeft = totalSeconds;

  $("flight").classList.toggle("resting", mode === "rest");
  $("station").classList.toggle("hidden", mode !== "rest");
  $("modeTag").textContent = mode === "focus" ? `in flight to ${p.name}` : "resting at the station";
  $("message").textContent = mode === "focus" ? "stay focused, captain!" : "stretch, drink water, rest your eyes 👀";
  updateView();
}

function updateView() {
  if (totalSeconds === 0) return;
  const progress = (totalSeconds - secondsLeft) / totalSeconds; // 0 → 1
  $("timeDisplay").textContent = formatTime(secondsLeft);
  document.title = intervalId ? `${formatTime(secondsLeft)} · Study Voyage` : "Study Voyage";

  if (mode === "focus") {
    moveRocket(progress);
    const kmLeft = Math.round(PLANETS[planet].km * (1 - progress));
    $("distance").textContent = `${kmLeft.toLocaleString("en-US")} km to ${PLANETS[planet].name}`;
  } else {
    rocket.setAttribute("transform", "translate(370 92)"); // parked under the station
    $("distance").textContent = "refueling... ⛽";
  }
}

// Put the rocket on the dotted path. progress 0 = Earth, 1 = planet
function moveRocket(progress) {
  const length = orbitPath.getTotalLength();
  const now = orbitPath.getPointAtLength(progress * length);
  const ahead = orbitPath.getPointAtLength(Math.min(length, progress * length + 1));
  const angle = Math.atan2(ahead.y - now.y, ahead.x - now.x) * 180 / Math.PI;
  rocket.setAttribute("transform", `translate(${now.x - 30} ${now.y - 30}) rotate(${angle} 30 30)`);
}

function startTimer() {
  // Save the END time, not just "minus 1 every second".
  // Then the timer stays correct even if the tab is in the background.
  endTime = Date.now() + secondsLeft * 1000;
  intervalId = setInterval(tick, 250);
  $("pauseBtn").textContent = "❚❚";
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  $("pauseBtn").textContent = "▶";
  updateView();
}

function tick() {
  secondsLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  updateView();
  if (secondsLeft === 0) finish();
}

function finish() {
  stopTimer();
  playBeep();
  if (mode === "focus") {
    saveSession();
    setMode("rest");
    const tip = REST_TIPS[Math.floor(Math.random() * REST_TIPS.length)];
    $("message").textContent = `arrived at ${PLANETS[planet].name}! stamp saved 🛂 rest tip: ${tip}`;
    startTimer(); // rest starts automatically
  } else {
    setMode("focus");
    $("message").textContent = "rest is over. press ▶ for the next flight";
  }
}

$("pauseBtn").addEventListener("click", () => {
  if (intervalId) {
    stopTimer();
    $("message").textContent = "paused";
  } else {
    startTimer();
    $("message").textContent = mode === "focus" ? "stay focused, captain!" : "rest your eyes 👀";
  }
});

$("skipBtn").addEventListener("click", () => {
  // Skipping does NOT save the mission
  setMode(mode === "focus" ? "rest" : "focus");
  $("message").textContent = "skipped (no stamp). press ▶ to start";
});

$("abortBtn").addEventListener("click", () => showPage("passport"));

// Short beep with the Web Audio API (no sound file)
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = 880;
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch (e) {
    console.log("no sound:", e);
  }
}

// ================= 4. Saving data (localStorage) =================
function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function loadSessions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveSession() {
  const sessions = loadSessions();
  sessions.push({
    date: todayString(),
    time: new Date().toTimeString().slice(0, 5),
    planet: planet,
    task: $("taskText").textContent,
    minutes: PLANETS[planet].focus
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

function todaySessions() {
  return loadSessions().filter(s => s.date === todayString());
}

// ================= 5. Passport (today's stats) =================
function renderPassport() {
  const sessions = todaySessions();
  const total = sessions.reduce((sum, s) => sum + s.minutes, 0);
  const goal = Number($("goalInput").value) || 120;
  const percent = Math.min(100, Math.round((total / goal) * 100));

  $("totalMinutes").textContent = total;
  $("missionCount").textContent = sessions.length;
  $("goalPercent").textContent = `${percent}%`;
  $("goalFill").style.width = `${percent}%`;

  const stamps = $("stamps");
  const bars = $("taskBars");
  stamps.innerHTML = "";
  bars.innerHTML = "";

  if (sessions.length === 0) {
    stamps.innerHTML = '<p class="empty">no stamps yet. finish your first flight! 🚀</p>';
    return;
  }

  // One stamp per finished mission
  sessions.forEach((s, i) => {
    const p = PLANETS[s.planet] || PLANETS.moon;
    const stamp = document.createElement("div");
    stamp.className = "stamp";
    stamp.style.setProperty("--c", p.color);
    stamp.style.setProperty("--r", `${(i * 37) % 24 - 12}deg`); // different tilt for each stamp
    stamp.innerHTML = `<span>arrived</span><b>${p.name}</b><span>${s.time}</span><i></i>`;
    stamp.querySelector("i").textContent = s.task; // textContent = safe from HTML injection
    stamps.appendChild(stamp);
  });

  // Minutes for each mission (task)
  const byTask = {};
  sessions.forEach(s => { byTask[s.task] = (byTask[s.task] || 0) + s.minutes; });
  const max = Math.max(...Object.values(byTask));
  Object.entries(byTask)
    .sort((a, b) => b[1] - a[1])
    .forEach(([task, minutes]) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<span class="row-name"></span>
        <div class="row-track"><div class="row-fill" style="width:${(minutes / max) * 100}%"></div></div>
        <span class="row-value">${minutes} min</span>`;
      row.querySelector(".row-name").textContent = task;
      bars.appendChild(row);
    });
}

$("goalInput").addEventListener("change", () => {
  localStorage.setItem(GOAL_KEY, $("goalInput").value);
  renderPassport();
});

$("clearBtn").addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(loadSessions().filter(s => s.date !== todayString())));
  renderPassport();
});

// ================= Start =================
$("goalInput").value = localStorage.getItem(GOAL_KEY) || 120;
$("nameInput").value = localStorage.getItem(NAME_KEY) || "";

// Press Space to pause / resume during a flight
document.addEventListener("keydown", e => {
  if (e.code === "Space" && $("flight").classList.contains("active")) {
    e.preventDefault();
    $("pauseBtn").click();
  }
});
