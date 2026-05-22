const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const welcomeMessage = document.getElementById("welcomeMessage");
const skillInput = document.getElementById("skillInput");
const addSkillButton = document.getElementById("addSkillButton");
const technicalSkillsList = document.getElementById("technicalSkillsList");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const quoteStatus = document.getElementById("quoteStatus");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteButton = document.getElementById("newQuoteButton");

// Displays the Assignment 2 welcome message as soon as the portfolio loads.
welcomeMessage.textContent = "Welcome to my portfolio page!";

// Toggles between the light palette and the dark palette.
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  themeToggle.textContent = body.classList.contains("dark-theme")
    ? "Light Mode"
    : "Switch Theme";
});

// Adds a new technical skill instantly to the visible skills list.
function addSkill() {
  const skill = skillInput.value.trim();

  if (!skill) {
    return;
  }

  const item = document.createElement("li");
  item.textContent = skill;
  technicalSkillsList.appendChild(item);
  skillInput.value = "";
  skillInput.focus();
}

addSkillButton.addEventListener("click", addSkill);
skillInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addSkill();
  }
});

// Shows validation feedback for the contact form without reloading the page.
function setStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    setStatus("Please complete all required fields before submitting.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    setStatus("Please enter a valid email address.", "error");
    return;
  }

  setStatus(`Thanks, ${name}. Your message has been validated successfully.`, "success");
  contactForm.reset();
});

// Fetches a random quote from a public API and updates the portfolio dynamically.
async function loadQuote() {
  quoteStatus.textContent = "Loading quote...";
  quoteText.textContent = "";
  quoteAuthor.textContent = "";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error("Quote request failed.");
    }

    const data = await response.json();
    quoteStatus.textContent = "Quote loaded successfully.";
    quoteText.textContent = `"${data.quote}"`;
    quoteAuthor.textContent = `- ${data.author}`;
  } catch (error) {
    quoteStatus.textContent = "Unable to load a quote right now. Please try again.";
    quoteAuthor.textContent = "";
  }
}

newQuoteButton.addEventListener("click", loadQuote);
loadQuote();
