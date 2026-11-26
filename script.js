// Password
const secretPassword = "bella";

function checkPassword() {
    const passwordInput = document.getElementById("passwordInput");
    const errorMessage = document.getElementById("errorMessage");
    const passwordScreen = document.getElementById("passwordScreen");
    const surpriseScreen = document.getElementById("surpriseScreen");

    if (passwordInput.value === secretPassword) {
        passwordScreen.style.display = "none";
        surpriseScreen.style.display = "block";
    } else {
        errorMessage.textContent = "Wrong password! Try again ❤️";
        passwordInput.value = "";
    }
}

// Go to message page
function goToMessage() {
    window.location.href = "message.html";
}

// Scratch to reveal photo
const scratchCanvas = document.getElementById("scratchCanvas");

if (scratchCanvas) {
    const ctx = scratchCanvas.getContext("2d");

    let isScratching = false;

    function setupCanvas() {
        const container = scratchCanvas.parentElement;

        scratchCanvas.width = container.offsetWidth;
        scratchCanvas.height = container.offsetHeight;

        ctx.globalCompositeOperation = "source-over";

        const gradient = ctx.createLinearGradient(
            0,
            0,
            scratchCanvas.width,
            scratchCanvas.height
        );

        gradient.addColorStop(0, "#65001b");
        gradient.addColorStop(0.5, "#a00032");
        gradient.addColorStop(1, "#35000f");

        ctx.fillStyle = gradient;
        ctx.fillRect(
            0,
            0,
            scratchCanvas.width,
            scratchCanvas.height
        );

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 22px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "Scratch to Reveal ♡",
            scratchCanvas.width / 2,
            scratchCanvas.height / 2
        );
    }

    function scratch(e) {
        if (!isScratching) return;

        const rect = scratchCanvas.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.globalCompositeOperation = "destination-out";

        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();
    }

    scratchCanvas.addEventListener("pointerdown", function (e) {
        isScratching = true;
        scratch(e);
    });

    scratchCanvas.addEventListener("pointermove", scratch);

    window.addEventListener("pointerup", function () {
        isScratching = false;
    });

    setupCanvas();
}