const profileForm = document.getElementById("profileForm");

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");

const taskNotification = document.getElementById("taskNotification");
const moodNotification = document.getElementById("moodNotification");
const darkMode = document.getElementById("darkMode");

const successMessage = document.getElementById("successMessage");

function loadSettings() {

    const profile = JSON.parse(
        localStorage.getItem("userProfile")
    ) || {};

    const preferences = JSON.parse(
        localStorage.getItem("userPreferences")
    ) || {};

    userName.value = profile.name || "";
    userEmail.value = profile.email || "";

    taskNotification.checked =
        preferences.taskNotification ?? true;

    moodNotification.checked =
        preferences.moodNotification ?? true;

    darkMode.checked =
        preferences.darkMode ?? false;

    applyDarkMode();
}

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const profile = {
        name: userName.value.trim(),
        email: userEmail.value.trim()
    };

    if (!profile.name || !profile.email) {
        showMessage("Nama dan email wajib diisi.", true);
        return;
    }

    localStorage.setItem(
        "userProfile",
        JSON.stringify(profile)
    );

    showMessage("Profil berhasil disimpan!");
});

function savePreferences() {

    const preferences = {
        taskNotification: taskNotification.checked,
        moodNotification: moodNotification.checked,
        darkMode: darkMode.checked
    };

    localStorage.setItem(
        "userPreferences",
        JSON.stringify(preferences)
    );

    applyDarkMode();
}

taskNotification.addEventListener("change", savePreferences);
moodNotification.addEventListener("change", savePreferences);
darkMode.addEventListener("change", savePreferences);

function applyDarkMode() {

    if (darkMode.checked) {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
}

function showMessage(message, isError = false) {

    successMessage.textContent = message;

    successMessage.style.color = isError
        ? "#D9534F"
        : "#39845C";

    setTimeout(() => {
        successMessage.textContent = "";
    }, 3000);
}

loadSettings();