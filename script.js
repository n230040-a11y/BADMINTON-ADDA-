// RALLYROOT: small beginner-friendly interactions

// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after choosing a section
const navigationItems = navLinks.querySelectorAll("a");
navigationItems.forEach(function (item) {
  item.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Enquiry form: demonstrate validation and a page message (no data is sent)
const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

enquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const visitorName = document.getElementById("visitorName").value.trim();

  if (visitorName === "") {
    formMessage.textContent = "Please enter your name before submitting.";
    return;
  }

  formMessage.textContent = "Thanks, " + visitorName + "! Your sample enquiry is ready. (Demo only — nothing was sent.)";
  enquiryForm.reset();
});

// Display the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
