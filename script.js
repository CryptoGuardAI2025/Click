
let users = {};
let currentUser = null;

const langButtons = document.querySelectorAll(".lang-toggle button");
const translatables = document.querySelectorAll("[data-de]");

langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        langButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const lang = btn.id === "lang-en" ? "en" : "de";
        translatables.forEach(el => {
            el.textContent = el.dataset[lang];
        });
    });
});

document.getElementById("submitName").onclick = function() {
    const username = document.getElementById("username").value.trim();
    if (!username) {
        alert("Bitte gib einen Namen ein / Please enter a name.");
        return;
    }
    if (users[username]) {
        alert("Name bereits vergeben / Name already taken.");
        return;
    }
    users[username] = 0;
    currentUser = username;
    document.querySelector(".button-area").style.display = "block";
    document.getElementById("submitName").disabled = true;
    document.getElementById("username").disabled = true;
    updateLeaderboard();
};

document.getElementById("dontPush").onclick = function() {
    if (!currentUser) return;
    users[currentUser] += 1;
    updateLeaderboard();
    const audio = new Audio("click.mp3");
    audio.play();
};

function updateLeaderboard() {
    const table = document.getElementById("leaderboardTable");
    table.innerHTML = "";
    const sorted = Object.entries(users).sort((a, b) => b[1] - a[1]);
    sorted.forEach(([name, clicks], index) => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${index + 1}</td><td>${name}</td><td>${clicks}</td>`;
        table.appendChild(row);
    });
}
