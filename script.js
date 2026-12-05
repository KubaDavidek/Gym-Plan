const settingsButton = document.querySelector(".settings-trigger");
const settingsPanel = document.querySelector("#settings-panel");
const settingsBackdrop = document.querySelector("#settings-backdrop");
const closeButton = document.querySelector(".settings-close");
const themeToggle = document.querySelector("#theme-toggle");
const themeStorageKey = "gym-plan-theme";
let closeTimer;

const exerciseImages = [
    "Behind the Back Wrist Curl (Barbell).png",
    "Bench Press (Dumbbell).png",
    "Bent Over Row (Barbell).png",
    "Bicep Curl (Dumbbell).png",
    "Chest Fly (Machine).png",
    "Decline Bench Press (Machine).png",
    "Hammer Curl (Cable).png",
    "Hammer Curl (Dumbbell).png",
    "Incline Bench Press (Dumbbell).png",
    "Lat Pulldown (Cable).png",
    "Lat Pulldown - Close Grip (Cable).png",
    "Lateral Raise (Dumbbell).png",
    "Low Cable Fly Crossovers.png",
    "Overhead Triceps Extension (Cable).png",
    "Preacher Curl (Machine).png",
    "Rear Delt Reverse Fly (Machine).png",
    "Reverse Curl (Cable).png",
    "Seated Row (Machine).png",
    "Shoulder Press (Dumbbell).png",
    "Shoulder Press (Machine Plates).png",
    "Single Arm Lateral Raise (Cable).png",
    "Skullcrusher (Barbell).png",
    "Straight Arm Lat Pulldown (Cable).png",
    "Triceps Rope Pushdown.png"
];

function normalizeExerciseName(name) {
    return name.toLowerCase().replaceAll("dumbell", "dumbbell").replace(/[^a-z0-9]/g, "");
}

const exerciseImageByName = new Map(
    exerciseImages.map((filename) => [normalizeExerciseName(filename.replace(/\.png$/i, "")), filename])
);

document.querySelectorAll(".cviky > h2, .cviky > h3, .cviky > h4").forEach((exercise) => {
    const name = exercise.textContent.trim();
    const image = exerciseImageByName.get(normalizeExerciseName(name));

    if (!image) {
        return;
    }

    const label = document.createElement("span");
    label.className = "exercise-name";
    label.textContent = name;

    const thumbnail = document.createElement("img");
    thumbnail.className = "exercise-thumbnail";
    thumbnail.src = `Obrazky/${image}`;
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    thumbnail.decoding = "async";

    exercise.classList.add("exercise-item");
    exercise.replaceChildren(thumbnail, label);
});

function setPanelOpen(isOpen) {
    window.clearTimeout(closeTimer);
    settingsButton.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        settingsPanel.hidden = false;
        settingsBackdrop.hidden = false;
        void settingsPanel.offsetWidth;
        settingsPanel.classList.add("is-open");
        settingsBackdrop.classList.add("is-open");
        closeButton.focus();
        return;
    }

    settingsPanel.classList.remove("is-open");
    settingsBackdrop.classList.remove("is-open");
    settingsButton.focus();
    closeTimer = window.setTimeout(() => {
        settingsPanel.hidden = true;
        settingsBackdrop.hidden = true;
    }, 900);
}

function setTheme(isDark) {
    document.body.dataset.theme = isDark ? "dark" : "light";
    themeToggle.checked = isDark;

    try {
        localStorage.setItem(themeStorageKey, isDark ? "dark" : "light");
    } catch {
        // The theme still works for this page view if storage is unavailable.
    }
}

let savedTheme = "light";

try {
    savedTheme = localStorage.getItem(themeStorageKey) || "light";
} catch {
    savedTheme = "light";
}

setTheme(savedTheme === "dark");

settingsButton.addEventListener("click", () => setPanelOpen(true));
closeButton.addEventListener("click", () => setPanelOpen(false));
settingsBackdrop.addEventListener("click", () => setPanelOpen(false));
themeToggle.addEventListener("change", () => setTheme(themeToggle.checked));

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !settingsPanel.hidden) {
        setPanelOpen(false);
    }
});