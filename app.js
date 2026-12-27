const API_URL = "https://studiomate-api.aradhanadg.workers.dev/api/chat";
const STORAGE_KEY = "studiomate_state_v1";

const FIELDS = [
  { id: "architecture", name: "Architecture & Sketching" },
  { id: "coding", name: "Python & Java Coding" },
  { id: "math", name: "Mathematics" },
  { id: "design", name: "UI & Product Design" },
  { id: "general", name: "General Study" }
];

const COMPANIONS = [
  {
    id: "kora",
    name: "Kora",
    style: "Crisp, structured, encouraging pixel-studio mentor."
  },
  {
    id: "pixel",
    name: "Pixel",
    style: "Playful, fast-paced, example-first tutor."
  }
];

const defaultState = {
  profile: {
    username: "Rishi",
    onboarded: false,
    quizSummary: ""
  },
  activeField: "architecture",
  companionId: "kora",
  messages: [
    {
      role: "assistant",
      text: "StudioMate online. Pick a subject, ask a question, or run a quick study check."
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      profile: { ...defaultState.profile, ...(parsed.profile || {}) },
      messages: Array.isArray(parsed.messages) && parsed.messages.length
        ? parsed.messages
        : structuredClone(defaultState.messages)
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues
  }
}

function getFieldName(fieldId) {
  return (FIELDS.find((f) => f.id === fieldId) || FIELDS[4]).name;
}

function getCompanion() {
  return COMPANIONS.find((c) => c.id === state.companionId) || COMPANIONS[0];
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderMessages() {
  const log = document.getElementById("chat-log") || document.getElementById("messages");
  if (!log) return;

  log.innerHTML = state.messages
    .map((m) => {
      const roleClass = m.role === "user" ? "msg-user" : "msg-ai";
      const label = m.role === "user" ? escapeHtml(state.profile.username || "You") : escapeHtml(getCompanion().name);
      return `
        <div class="msg ${roleClass}">
          <div class="msg-meta">${label}</div>
          <div class="msg-body">${escapeHtml(m.text).replaceAll("\n", "<br>")}</div>
        </div>
      `;
    })
    .join("");

  log.scrollTop = log.scrollHeight;
}

function renderControls() {
  const fieldSelect = document.getElementById("field-select");
  if (fieldSelect) {
    if (!fieldSelect.options.length) {
      fieldSelect.innerHTML = FIELDS.map(
        (f) => `<option value="${f.id}">${escapeHtml(f.name)}</option>`
      ).join("");
    }
    fieldSelect.value = state.activeField;
  }

  const compSelect = document.getElementById("companion-select");
  if (compSelect) {
    if (!compSelect.options.length) {
      compSelect.innerHTML = COMPANIONS.map(
        (c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`
      ).join("");
    }
    compSelect.value = state.companionId;
  }

  const nameInput = document.getElementById("username-input");
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = state.profile.username || "";
  }

  const quizInput = document.getElementById("quiz-summary-input");
  if (quizInput && document.activeElement !== quizInput) {
    quizInput.value = state.profile.quizSummary || "";
  }

  const onboarding = document.getElementById("onboarding-panel");
  if (onboarding) {
    onboarding.style.display = state.profile.onboarded ? "none" : "block";
  }
}

async function callBackendAI(promptText) {
  const companion = getCompanion();
  const payload = {
    field: state.activeField,
    fieldName: getFieldName(state.activeField),
    companion: companion.name,
    companionStyle: companion.style,
    username: state.profile.username || "Student",
    quizSummary: state.profile.quizSummary || "",
    prompt: promptText
  };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data.reply || data.response || "No response generated.";
}

async function handleSendMessage(rawPrompt) {
  const promptText = String(rawPrompt || "").trim();
  if (!promptText) return;

  const input = document.getElementById("chat-input") || document.getElementById("prompt-input");
  const sendBtn = document.getElementById("send-btn");

  state.messages.push({ role: "user", text: promptText });
  saveState();
  renderMessages();

  if (input) input.value = "";
  if (sendBtn) sendBtn.disabled = true;

  const pendingIndex = state.messages.push({ role: "assistant", text: "Thinking..." }) - 1;
  renderMessages();

  try {
    const reply = await callBackendAI(promptText);
    state.messages[pendingIndex] = { role: "assistant", text: reply };
  } catch (err) {
    state.messages[pendingIndex] = {
      role: "assistant",
      text: `Connection issue: ${err.message || "Could not reach studiomate-api."}`
    };
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    saveState();
    renderMessages();
  }
}

function bindEvents() {
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input") || document.getElementById("prompt-input");
  const sendBtn = document.getElementById("send-btn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSendMessage(input ? input.value : "");
    });
  }

  if (sendBtn && !form) {
    sendBtn.addEventListener("click", () => {
      handleSendMessage(input ? input.value : "");
    });
  }

  if (input && !form) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage(input.value);
      }
    });
  }

  const fieldSelect = document.getElementById("field-select");
  if (fieldSelect) {
    fieldSelect.addEventListener("change", (e) => {
      state.activeField = e.target.value;
      saveState();
    });
  }

  const compSelect = document.getElementById("companion-select");
  if (compSelect) {
    compSelect.addEventListener("change", (e) => {
      state.companionId = e.target.value;
      saveState();
      renderMessages();
    });
  }

  const saveProfileBtn = document.getElementById("save-profile-btn");
  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
      const nameInput = document.getElementById("username-input");
      const quizInput = document.getElementById("quiz-summary-input");
      state.profile.username = (nameInput?.value || "Rishi").trim() || "Rishi";
      state.profile.quizSummary = (quizInput?.value || "").trim();
      state.profile.onboarded = true;
      saveState();
      renderControls();
      renderMessages();
    });
  }

  const clearBtn = document.getElementById("clear-chat-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.messages = structuredClone(defaultState.messages);
      saveState();
      renderMessages();
    });
  }
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Safe fallback if sw.js is absent
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderControls();
  renderMessages();
  bindEvents();
  registerServiceWorker();
});
