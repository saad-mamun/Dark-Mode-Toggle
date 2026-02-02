const toggleSwitch = document.querySelector("#checkbox");
const currentTheme = localStorage.getItem("theme");

// 1. Check if user has a saved preference
if (currentTheme) {
  document.body.classList.add(currentTheme);

  if (currentTheme === "dark-mode") {
    toggleSwitch.checked = true;
  }
}

// 2. Function to switch the theme
function switchTheme(e) {
  if (e.target.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light-mode");
  }
}

// 3. Add the event listener
toggleSwitch.addEventListener("change", switchTheme);
