// Secret Password
const secretPassword = "bella";


// Check Password
function checkPassword() {

    const password = document.getElementById("passwordInput").value;
    const errorMessage = document.getElementById("errorMessage");

    if (password === secretPassword) {

        // Hide Password Screen
        document.getElementById("passwordScreen").style.display = "none";

        // Show Heart Screen
        document.getElementById("surpriseScreen").style.display = "flex";

    } else {

        // Wrong Password
        errorMessage.textContent = "Wrong password! Try again ♡";

    }

}


// Open Message Page
function goToMessage() {

    window.location.href = "message.html";

}


// Send Reply
function sendReply() {

    const message = document.getElementById("replyMessage").value.trim();

    const status = document.getElementById("replyStatus");

    if (message === "") {

        status.textContent = "Write something from your heart first ♡";

        return;

    }

    const yourEmail = "YOUR_EMAIL@example.com";

    const subject = encodeURIComponent("A message from Ahmed ❤️");

    const body = encodeURIComponent(message);

    window.location.href =
        `mailto:${yourEmail}?subject=${subject}&body=${body}`;

}