(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();
    const status = document.getElementById("formStatus");
    document.getElementById("nameError").textContent = name.length < 2 ? "Enter your name." : "";
    document.getElementById("emailError").textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email." : "";
    document.getElementById("messageError").textContent = msg.length < 10 ? "Enter at least 10 characters." : "";
    if (name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && msg.length >= 10) {
      status.textContent = "Form validated! Connect Formspree/backend to send live messages or email sudalairajkumar144@gmail.com.";
    }
  });
})();
