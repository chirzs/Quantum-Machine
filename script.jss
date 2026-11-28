
// QUANTUM MACHINE - JAVASCRIPT

// Welcome message
console.log("Quantum Machine initialized.");

// Button interaction
const button = document.querySelector(".btn");

if (button) {
  button.addEventListener("click", function(event) {
    event.preventDefault();

    alert("Welcome to Quantum Machine!");
  });
}

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Simple entrance animation
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");

  if (hero) {
    hero.style.opacity = "0";
    hero.style.transform = "translateY(20px)";

    setTimeout(() => {
      hero.style.transition = "0.8s ease";
      hero.style.opacity = "1";
      hero.style.transform = "translateY(0)";
    }, 100);
  }
});
