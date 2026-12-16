const USER_EMAIL = "yadavankit9289155153@gmail.com";

const skillDescriptions = {
  "HTML5": "Semantic markup, accessible structure, and clean forms.",
  "CSS3": "Responsive layouts, Flexbox/Grid, custom themes, and smooth transitions.",
  "JavaScript": "DOM manipulation, event handling, state updates, and LocalStorage.",
  "Python": "Scripting, problem-solving, and structured application logic.",
  "Git & GitHub": "Version control, commits, branches, and repository hosting."
};

// Elements
const themeToggle = document.getElementById("themeToggle");
const statusToggle = document.getElementById("statusToggle");
const statusText = document.getElementById("statusText");

const editBioBtn = document.getElementById("editBioBtn");
const bioText = document.getElementById("bioText");
const bioEditor = document.getElementById("bioEditor");
const bioInput = document.getElementById("bioInput");
const saveBioBtn = document.getElementById("saveBioBtn");
const cancelBioBtn = document.getElementById("cancelBioBtn");

const skillChips = document.querySelectorAll(".skill-chip");
const skillNote = document.getElementById("skillNote");

const copyEmailBtn = document.getElementById("copyEmailBtn");
const endorseBtn = document.getElementById("endorseBtn");
const endorseCount = document.getElementById("endorseCount");
const toastMsg = document.getElementById("toastMsg");

let isAvailable = true;
let endorsements = Number(localStorage.getItem("profileEndorsements")) || 0;
let toastTimer;

// Load saved bio & endorsements
const savedBio = localStorage.getItem("profileBio");
if (savedBio) {
  bioText.textContent = savedBio;
}
endorseCount.textContent = endorsements;

function showToast(message) {
  toastMsg.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMsg.textContent = "";
  }, 2500);
}

// 1. Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  showToast(isDark ? "Dark mode enabled" : "Light mode enabled");
});

// 2. Availability Toggle
statusToggle.addEventListener("click", () => {
  isAvailable = !isAvailable;
  statusToggle.classList.toggle("available", isAvailable);
  statusToggle.classList.toggle("busy", !isAvailable);
  statusText.textContent = isAvailable ? "Open to Internships" : "Currently Focused";
  showToast(`Status updated: ${statusText.textContent}`);
});

// 3. Edit Bio
editBioBtn.addEventListener("click", () => {
  bioInput.value = bioText.textContent.trim();
  bioEditor.classList.remove("hidden");
  bioText.classList.add("hidden");
  editBioBtn.classList.add("hidden");
  bioInput.focus();
});

cancelBioBtn.addEventListener("click", () => {
  bioEditor.classList.add("hidden");
  bioText.classList.remove("hidden");
  editBioBtn.classList.remove("hidden");
});

saveBioBtn.addEventListener("click", () => {
  const updated = bioInput.value.trim();
  if (!updated) {
    showToast("Bio cannot be empty.");
    return;
  }
  bioText.textContent = updated;
  localStorage.setItem("profileBio", updated);
  bioEditor.classList.add("hidden");
  bioText.classList.remove("hidden");
  editBioBtn.classList.remove("hidden");
  showToast("Bio saved!");
});

// 4. Skill Highlighting
skillChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const alreadyActive = chip.classList.contains("active");
    skillChips.forEach((c) => c.classList.remove("active"));

    if (!alreadyActive) {
      chip.classList.add("active");
      const skillName = chip.dataset.skill;
      skillNote.textContent = `${skillName}: ${skillDescriptions[skillName] || ""}`;
    } else {
      skillNote.textContent = "Select a skill to see focus area.";
    }
  });
});

// 5. Copy Email
copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(USER_EMAIL);
    showToast("Email copied to clipboard!");
  } catch {
    showToast(USER_EMAIL);
  }
});

// 6. Endorse Counter
endorseBtn.addEventListener("click", () => {
  endorsements += 1;
  endorseCount.textContent = endorsements;
  localStorage.setItem("profileEndorsements", endorsements);
  showToast("Thanks for the endorsement!");
});