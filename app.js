const STORE_KEY = "studiomate_v2_state";

const FIELDS = [
  { id: "art", name: "Art & Architectural Sketching" },
  { id: "diy", name: "DIY Makers & Upcyclers" },
  { id: "music", name: "Musicians & Instrument Learners" },
  { id: "rpg", name: "Tabletop RPG & Worldbuilders" },
  { id: "garden", name: "Home Gardeners & Plant Care" },
  { id: "photo", name: "Photographers & Video Editors" },
  { id: "chess", name: "Chess & Strategy Gamers" },
  { id: "baking", name: "Home Bakers & Kitchen Tinkerers" },
  { id: "lang", name: "Language Learners & Readers" },
  { id: "study", name: "Multi-Style Learners" }
];

const QUIZZES = {
  art: [
    "What is your primary art category (architecture, portraits, animals, comics, landscapes, or abstract)?",
    "Which medium do you use most (graphite pencil, fineliner ink, watercolor, charcoal, markers, or digital)?",
    "Do you prefer clean minimalist compositions or highly detailed work?",
    "How comfortable are you with 1-point, 2-point, and 3-point perspective?",
    "What color palette do you gravitate toward (monochrome ink, warm tones, cool tones, or muted pastels)?",
    "Which part challenges you most right now (proportions, shading, hands/faces, depth, or symmetry)?",
    "How long is a typical drawing session for you (10, 20, 45, or 60+ minutes)?",
    "Do you work from reference photos, live observation, or imagination?",
    "What is your main goal right now (daily skill building, school/competition piece, or building a portfolio)?",
    "Do you want gentle step-by-step coaching or blunt, direct critique?"
  ],
  diy: [
    "What spare parts do you currently have on hand?",
    "What tools can you safely access (screwdriver, hot glue, soldering iron, scissors, etc.)?",
    "Do you want mechanical builds, decorative upcycles, or functional desk gadgets?",
    "What is your experience level with small hardware or electronics?",
    "How big should the finished build be?",
    "How much time do you have for this project?",
    "Do you prefer zero-glue snap fits or permanent assembly?",
    "Should it move/fidget or stay static?",
    "What materials do you want to avoid?",
    "Do you want safety tips and troubleshooting checklists included?"
  ],
  music: [
    "Which instrument (or voice) are you practicing?",
    "What is your current skill level?",
    "Which genre or style excites you most?",
    "How many minutes can you practice each day?",
    "What is hardest right now (rhythm, chord changes, ear training, speed, or theory)?",
    "Do you read sheet music, tabs/chords, or play by ear?",
    "Do you practice with a metronome?",
    "What song or piece are you working toward?",
    "Do you prefer short drills or full song breakdowns?",
    "How strict should your practice coach be?"
  ],
  rpg: [
    "What system or setting are you running or playing?",
    "What is the tone (heroic, mystery, cozy, dark, or comedy)?",
    "Are you the Dungeon Master/GM or a player?",
    "How many players are in the group?",
    "What part needs the most help (NPCs, plot hooks, pacing, lore, or balance)?",
    "Do you prefer improvisational prompts or detailed outlines?",
    "What level/power tier is the campaign?",
    "What themes should always be avoided?",
    "How long is a typical session?",
    "Should I keep continuity notes in summary format after each scene?"
  ],
  garden: [
    "Are you growing indoors, on a balcony, or outdoors?",
    "What climate or season are you currently in?",
    "How much direct sunlight does your spot get daily?",
    "Which plants are you caring for right now?",
    "How often do you usually water them?",
    "What soil or potting mix do you use?",
    "Are you seeing any issues (yellow leaves, spots, drooping, pests)?",
    "Do you prefer organic/home remedies or store-bought care?",
    "Are there pets or kids around the plants?",
    "Do you want a weekly watering and care checklist?"
  ],
  photo: [
    "What camera do you use (phone camera, DSLR, mirrorless, or editor only)?",
    "What do you love shooting most (buildings, portraits, street, nature, or short videos)?",
    "Do you prefer natural light, golden hour, or indoor lighting?",
    "What editing app do you use?",
    "What is your weakest area (framing, exposure, pacing, color, or storytelling)?",
    "Do you edit photo montages, voiceover videos, or single stills?",
    "What mood do you aim for (clean, cinematic, bright, or high-contrast)?",
    "Do you plan shots beforehand or shoot spontaneously?",
    "What is the target platform or audience?",
    "Do you want strict composition critique or creative story ideas?"
  ],
  chess: [
    "What is your approximate rating or experience level?",
    "What time control do you play most (bullet, blitz, rapid, or daily)?",
    "Do you struggle more in openings, middlegames, or endgames?",
    "What is your favorite opening with White?",
    "What do you usually play against 1.e4 or 1.d4?",
    "Do you blunder tactics or run low on time more often?",
    "Do you prefer aggressive attacks or solid positional play?",
    "How many minutes a day can you review games?",
    "Do you want plain-English explanations instead of engine lines?",
    "What is your next milestone goal?"
  ],
  baking: [
    "What do you want to bake or cook most often?",
    "Do you use an oven, air fryer, stovetop, or microwave?",
    "Are there any dietary restrictions or allergies?",
    "Do you measure in cups/spoons or grams?",
    "What is your experience level?",
    "Which step trips you up most (texture, crispiness, rising, seasoning, or timing)?",
    "How many servings do you usually make?",
    "What staple ingredients do you almost always have?",
    "Do you prefer quick recipes under 30 minutes or weekend projects?",
    "Want automatic ingredient-substitution tips?"
  ],
  lang: [
    "Which language are you learning right now?",
    "What is your current level (absolute beginner, A2, B1, etc.)?",
    "What is your main goal (speaking, reading, travel, school, or anime/media)?",
    "How many minutes a day can you study?",
    "Which skill feels hardest (grammar, vocabulary, pronunciation, or listening)?",
    "Do you want romanized hints along with native script?",
    "What topics interest you most for practice dialogues?",
    "Should I correct every mistake or only major ones?",
    "Do you like flashcard drills or real mini-conversations?",
    "Want daily 5-word recap lists?"
  ],
  study: [
    "What subject or topic are you studying right now?",
    "How do you learn best (visual bullets, short audio-style explanations, or step-by-step checklists)?",
    "How long can you comfortably focus before a break?",
    "Do you prefer simple language or textbook terminology?",
    "What feels hardest about this topic right now?",
    "Do you have an upcoming exam or deadline?",
    "Do you learn faster with real-life examples or analogies?",
    "Want mini quizzes after every explanation?",
    "Do you prefer concise summaries or deeper breakdowns?",
    "What score or confidence level are you aiming for?"
  ]
};

const COMPANIONS = [
  { id: "kora", name: "Kora", badge: "[O_O]", style: "Warm, upbeat coach who celebrates small wins.", pitch: 1.1, rate: 1.0 },
  { id: "vex", name: "Vex", badge: "[>_<]", style: "Sharp, no-fluff critic who gets straight to the fix.", pitch: 0.9, rate: 1.08 },
  { id: "milo", name: "Milo", badge: "[^_^]", style: "Calm, patient mentor who explains step-by-step.", pitch: 1.0, rate: 0.94 },
  { id: "nova", name: "Nova", badge: "[*_*]", style: "Energetic, creative brainstormer full of fresh angles.", pitch: 1.18, rate: 1.05 },
  { id: "sage", name: "Sage", badge: "[-_-]", style: "Quiet, thoughtful master focused on clean fundamentals.", pitch: 0.85, rate: 0.92 }
];

function defaultState() {
  return {
    profile: { email: "", username: "" },
    selectedFields: [],
    activeField: "art",
    showAllFields: true,
    companionId: "kora",
    settings: { theme: "theme-blue", sound: true, voice: false, fontSize: "15px", autoQuiz: true },
    quizState: {},
    history: [],
    activeChatId: null
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      profile: { ...defaultState().profile, ...(parsed.profile || {}) },
      settings: { ...defaultState().settings, ...(parsed.settings || {}) }
    };
  } catch {
    return defaultState();
  }
}

let state = loadState();
function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} }

function playBeep(freq = 520, duration = 0.06) {
  if (!state.settings.sound) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {}
}

function speakText(text) {
  if (!("speechSynthesis" in window) || !text) return;
  const companion = COMPANIONS.find((c) => c.id === state.companionId) || COMPANIONS[0];
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.pitch = companion.pitch;
  utter.rate = companion.rate;
  window.speechSynthesis.speak(utter);
}

function applyThemeAndPrefs() {
  document.body.classList.remove("theme-blue", "theme-orange", "theme-green", "theme-purple", "theme-slate");
  document.body.classList.add(state.settings.theme || "theme-blue");
  document.documentElement.style.setProperty("--msg-size", state.settings.fontSize || "15px");
  document.getElementById("theme-select").value = state.settings.theme;
  document.getElementById("toggle-sound").checked = !!state.settings.sound;
  document.getElementById("toggle-voice").checked = !!state.settings.voice;
  document.getElementById("font-size-select").value = state.settings.fontSize;
  document.getElementById("quiz-toggle").checked = !!state.settings.autoQuiz;
}

function getFieldName(id) { return FIELDS.find((f) => f.id === id)?.name || id; }
function getCompanion() { return COMPANIONS.find((c) => c.id === state.companionId) || COMPANIONS[0]; }

function getActiveChat() {
  let chat = state.history.find((h) => h.id === state.activeChatId);
  if (!chat) {
    chat = { id: `chat_${Date.now()}`, fieldId: state.activeField, title: `${getFieldName(state.activeField)} Chat`, messages: [] };
    state.history.unshift(chat);
    state.activeChatId = chat.id;
    saveState();
  }
  return chat;
}

function pushMessage(role, content) {
  const chat = getActiveChat();
  chat.messages.push({ role, content });
  if (chat.messages.length === 1 && role === "user") chat.title = content.slice(0, 32);
  saveState();
  renderChat();
  renderHistory();
  if (role === "ai" && state.settings.voice) speakText(content);
}

function renderChat() {
  const log = document.getElementById("chat-log");
  const chat = state.history.find((h) => h.id === state.activeChatId);
  const messages = chat?.messages || [];
  document.body.classList.toggle("chat-active", messages.length > 0);
  document.getElementById("active-field-label").textContent = getFieldName(state.activeField);
  document.getElementById("active-companion-label").textContent = `Tutor: ${getCompanion().name}`;
  if (messages.length === 0) {
    log.innerHTML = `<div id="empty-state" class="empty-state">Choose a field or click <strong>10-Q Quiz</strong> to start personalized tutoring.</div>`;
    return;
  }
  log.innerHTML = "";
  for (const m of messages) {
    const div = document.createElement("div");
    div.className = `msg ${m.role}`;
    div.textContent = m.content;
    log.appendChild(div);
  }
  log.scrollTop = log.scrollHeight;
}

function renderHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = "";
  if (state.history.length === 0) { list.innerHTML = `<div class="hint">No saved chats yet.</div>`; return; }
  for (const h of state.history) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "history-item";
    btn.textContent = `${h.title} (${getFieldName(h.fieldId).split(" ")[0]})`;
    btn.addEventListener("click", () => {
      playBeep(480);
      state.activeChatId = h.id;
      state.activeField = h.fieldId;
      saveState();
      renderChat();
      renderFieldsPanel();
    });
    list.appendChild(btn);
  }
}

function renderFieldsPanel() {
  const list = document.getElementById("fields-list");
  const note = document.getElementById("fields-header-note");
  const toggleBtn = document.getElementById("change-fields-btn");
  list.innerHTML = "";
  const visibleFields = state.showAllFields ? FIELDS : FIELDS.filter((f) => f.id === state.activeField);
  note.textContent = state.showAllFields
    ? "Select a field to switch your tutor & 10-question quiz:"
    : "Pinned to your active field. Click CHANGE FIELDS to switch:";
  toggleBtn.textContent = state.showAllFields ? "PIN ACTIVE FIELD" : "CHANGE FIELDS";
  for (const f of visibleFields) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `field-btn ${f.id === state.activeField ? "active" : ""}`;
    btn.textContent = f.name;
    btn.addEventListener("click", () => {
      playBeep(560);
      state.activeField = f.id;
      state.showAllFields = false;
      state.activeChatId = null;
      saveState();
      renderFieldsPanel();
      renderChat();
      if (state.settings.autoQuiz && !state.quizState[f.id]?.completed) startQuizForField(f.id);
    });
    list.appendChild(btn);
  }
}

function startQuizForField(fieldId) {
  const questions = QUIZZES[fieldId] || QUIZZES.study;
  state.quizState[fieldId] = { active: true, index: 0, answers: [], completed: false };
  saveState();
  pushMessage("ai", `Let's calibrate your ${getFieldName(fieldId)} tutor (${getCompanion().name}).\nQuestion 1/10: ${questions[0]}`);
}

async function callBackendAI(promptText) {
  const qs = state.quizState[state.activeField];
  const quizSummary = qs?.completed && qs.answers.length ? qs.answers.map((a, i) => `Q${i + 1}: ${a}`).join(" | ") : "";
  const