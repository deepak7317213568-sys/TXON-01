
// Select contact form elements

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Handle form submission

contactForm.addEventListener("submit", async function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get user input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all fields.";
        return;
    }

    formStatus.textContent = "Sending message...";

    try {

        // Send data to Express backend
        const response = await fetch("/send-message", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })

        });

        // Read server response
        const result = await response.text();

        if (!response.ok) {
            throw new Error("Message could not be sent.");
        }

        // Show success message
        formStatus.textContent = result;
        formStatus.style.color = "#45e69b";

        // Clear form
        contactForm.reset();

    } catch (error) {

        // Show error message
        formStatus.textContent = "Something went wrong. Please try again.";
        formStatus.style.color = "#ff6b8a";

        console.error(error);

    }

});
