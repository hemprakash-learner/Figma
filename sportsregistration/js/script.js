
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    // Automatically select the event chosen on the Explore page
    const params = new URLSearchParams(window.location.search);
    const selectedEvent = params.get("event");

    if (selectedEvent) {
        const eventCheckbox = document.querySelector(
            `input[name="events"][value="${selectedEvent}"]`
        );

        if (eventCheckbox) {
            eventCheckbox.checked = true;
        }
    }

    // Handle registration form submission
    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const selectedEvents = document.querySelectorAll(
            'input[name="events"]:checked'
        );

        if (selectedEvents.length === 0) {
            alert("Please select at least one sports event!");
            return;
        }

        alert("Registration submitted successfully!");

        window.location.href = "success.html";
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Login successful! Welcome to Sports Day 2026.");

        window.location.href = "explore.html";
    });
}
