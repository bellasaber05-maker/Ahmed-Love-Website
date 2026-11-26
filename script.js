// =========================
// PASSWORD
// =========================

const secretPassword = "bella";

function checkPassword() {

    const password = document.getElementById("passwordInput").value;

    const errorMessage = document.getElementById("errorMessage");

    if (password === secretPassword) {

        document.getElementById("passwordScreen").style.display = "none";

        document.getElementById("surpriseScreen").style.display = "flex";

    } else {

        errorMessage.textContent = "Wrong password! Try again ♡";

    }

}


// =========================
// GO TO MESSAGE
// =========================

function goToMessage() {

    window.location.href = "message.html";

}


// =========================
// SCRATCH PHOTO
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("scratchCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let isScratching = false;

    let lastX = 0;
    let lastY = 0;


    function setupCanvas() {

        const rect = canvas.getBoundingClientRect();

        const dpr = window.devicePixelRatio || 1;

        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        ctx.globalCompositeOperation = "source-over";

        const gradient = ctx.createLinearGradient(
            0,
            0,
            rect.width,
            rect.height
        );

        gradient.addColorStop(0, "#850026");
        gradient.addColorStop(0.5, "#5c001b");
        gradient.addColorStop(1, "#30000e");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0,
            0,
            rect.width,
            rect.height
        );

        ctx.fillStyle = "#f5dce5";

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = "24px cursive";

        ctx.fillText(
            "Scratch to Reveal ♡",
            rect.width / 2,
            rect.height / 2
        );

    }


    function getPosition(event) {

        const rect = canvas.getBoundingClientRect();

        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };

    }


    function scratch(event) {

        if (!isScratching) return;

        const position = getPosition(event);

        ctx.globalCompositeOperation = "destination-out";

        ctx.lineWidth = 48;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();

        ctx.moveTo(lastX, lastY);

        ctx.lineTo(position.x, position.y);

        ctx.stroke();

        ctx.beginPath();

        ctx.arc(
            position.x,
            position.y,
            24,
            0,
            Math.PI * 2
        );

        ctx.fill();

        lastX = position.x;
        lastY = position.y;

    }


    canvas.addEventListener("pointerdown", function (event) {

        isScratching = true;

        canvas.setPointerCapture(event.pointerId);

        const position = getPosition(event);

        lastX = position.x;
        lastY = position.y;

        scratch(event);

    });


    canvas.addEventListener("pointermove", scratch);


    canvas.addEventListener("pointerup", function () {

        isScratching = false;

    });


    canvas.addEventListener("pointercancel", function () {

        isScratching = false;

    });


    setupCanvas();

});