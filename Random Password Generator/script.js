const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:',.<>?/~`";

const passwordDisplay = document.getElementById("passwordDisplay");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const includeUppercase = document.getElementById("includeUppercase");
const includeNumbers = document.getElementById("includeNumbers");
const includeSymbols = document.getElementById("includeSymbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strengthBar = document.getElementById("strengthBar");
const strengthLabel = document.getElementById("strengthLabel");

function getCharacterPool() {
  let pool = LOWERCASE;
  if (includeUppercase.checked) pool += UPPERCASE;
  if (includeNumbers.checked) pool += NUMBERS;
  if (includeSymbols.checked) pool += SYMBOLS;
  return pool;
}

function generatePassword() {
  const pool = getCharacterPool();
  const length = parseInt(lengthSlider.value, 10);

  if (pool.length === 0) {
    passwordDisplay.value = "Select at least one option";
    return;
  }

  const array = new Uint32Array(length);
  crypto.getRandomValues(array);

  let password = "";
  for (let i = 0; i < length; i++) {
    password += pool[array[i] % pool.length];
  }

  passwordDisplay.value = password;
  updateStrengthMeter(length, pool);
}

function updateStrengthMeter(length, pool) {
  let charCategories = 1;
  if (includeUppercase.checked) charCategories++;
  if (includeNumbers.checked) charCategories++;
  if (includeSymbols.checked) charCategories++;

  const score = length * charCategories;

  let percent;
  let label;

  if (score < 24) {
    percent = 25;
    label = "Weak";
    strengthBar.style.background = "#e74c3c";
  } else if (score < 48) {
    percent = 55;
    label = "Medium";
    strengthBar.style.background = "#f39c12";
  } else {
    percent = 100;
    label = "Strong";
    strengthBar.style.background = "#2ecc71";
  }

  strengthBar.style.width = percent + "%";
  strengthLabel.textContent = label;
}

function copyToClipboard() {
  const text = passwordDisplay.value;
  if (!text || text === "Select at least one option") return;

  navigator.clipboard.writeText(text).catch(() => {
    passwordDisplay.select();
    document.execCommand("copy");
  });

  showToast("Copied to clipboard");
}

function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 2000);
}

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyToClipboard);

generatePassword();
