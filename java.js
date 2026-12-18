const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = form.querySelector("input[type='text']").value;

    message.textContent = "Thank you " + name + "! Your message has been received.";

    form.reset();
});
