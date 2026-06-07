// handle the contact form submission instead of just the button click
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    // prevent the browser from reloading the page
    event.preventDefault();

    const name = this.querySelector("input[type='text']").value.trim();
    const email = this.querySelector("input[type='email']").value.trim();
    // phone field is type="tel" in the markup, not number
    const phone = this.querySelector("input[type='tel']").value.trim();
    const message = this.querySelector("textarea").value.trim();

    if (name && email && phone && message) {
        alert("Message sent successfully!");
        // optionally reset the form for a better UX
        this.reset();
    } else {
        alert("Please fill in all fields.");
    }
});