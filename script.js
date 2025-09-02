// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form (demo only)
const form = document.getElementById("contactForm");
const msg = document.querySelector(".form-msg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  msg.textContent = "Thanks! Your message has been recorded (demo only).";
  form.reset();
});