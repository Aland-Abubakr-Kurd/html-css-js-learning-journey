// Author: Aland Abubakr
// GitHub: https://github.com/Aland-Abubakr-Kurd

// Prompt user for input immediately when the page loads
let favoriteGame = prompt("Welcome! What is your favorite video game?");
if (favoriteGame) {
    alert("Wow! " + favoriteGame + " is a fantastic game!");
}

// Changes the color of the main title.
// Called via the 'onclick' attribute in the HTML.
function changeColor() {
    let title = document.getElementById("main-title");
    title.style.color = "orange";
}

// Validates the contact form.
// Checks if the fields are filled before 'submitting'.
function submitForm() {
    let userName = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    if (userName && email && message) {
        alert("Thank you, " + userName + "! We have received your message.");
    } else {
        alert("Please fill all your form before submitting!");
    }
}