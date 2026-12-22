const modeToggle = document.getElementById("modeToggle");
const modeDialog = document.getElementById("modeDialog");
const modeLabel = document.getElementById("modeLabel");
const modeNames = {
  fun: "Sprout",
  balanced: "Explorer",
  pro: "Maker",
};

modeToggle.addEventListener("click", () => modeDialog.showModal());

document.querySelectorAll(".mode-options button").forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.mode;
    document.documentElement.dataset.uiMode = mode;
    modeLabel.textContent = modeNames[mode];

    document.querySelectorAll(".mode-options button").forEach((option) => {
      option.classList.toggle("selected", option === button);
    });

    modeDialog.close();
  });
});
