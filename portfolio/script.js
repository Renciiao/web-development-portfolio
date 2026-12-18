// Contact Form Functionalities
const form = document.getElementById("contactForm");
const errorBox = document.getElementById("formError");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    errorBox.textContent = "Please fill in your name, email address, and message.";
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    errorBox.textContent = "Please enter a valid email address.";
    return;
  }

  errorBox.textContent = "";
  alert("Thank you for contacting me!");
  form.reset();
});

// Greetings Functionalities
document.getElementById("greetBtn").addEventListener("click", function () {
  const hour = new Date().getHours();
  let text = "Good evening";
  if (hour < 12) text = "Good morning";
  else if (hour < 18) text = "Good afternoon";
  document.getElementById("greeting").textContent = text + "! Thanks for visiting my portfolio.";
});

// Dark mode toggle
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
});

// Typing animation on the Home page
const words = ["web development.", "problem solving.", "building websites.", "learning new things."];
const typed = document.getElementById("typed");
let wordIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const word = words[wordIndex];
  typed.textContent = word.substring(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(typeLoop, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1400);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 45);
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeLoop, 300);
  }
}
typeLoop();
