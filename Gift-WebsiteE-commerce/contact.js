// ===============================
// Contact Form JS
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.querySelector("form");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent page refresh

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Simple validation
        if (!name || !email || !message) {
            alert("Please fill in all fields before submitting.");
            return;
        }

        // Email format validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // If valid, show success message
        alert(`Thank you, ${name}! Your message has been sent successfully.`);

        // Clear form
        contactForm.reset();
    });
});
