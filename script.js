
/* =====================================
   OUR LITTLE WORLD
   Interactive Birthday Experience
===================================== */

// Birthday messages
const messages = [
    "Welcome to Our Little World ❤️",
    "A little world made with love ✨",
    "May your dreams shine forever 🌙",
    "Your magical adventure begins here! 🌸"
];

// Find the main heading
const heading = document.querySelector("h1");

// Change birthday messages when clicked
if (heading) {
    let messageIndex = 0;

    heading.style.cursor = "pointer";

    heading.addEventListener("click", () => {
        messageIndex = (messageIndex + 1) % messages.length;

        heading.textContent = messages[messageIndex];
    });
}

// Create floating magical stars
function createStar() {
    const star = document.createElement("span");

    star.textContent = "✦";

    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.bottom = "-20px";
    star.style.color = "#ffe6a7";
    star.style.fontSize = (10 + Math.random() * 18) + "px";
    star.style.pointerEvents = "none";
    star.style.zIndex = "10";

    document.body.appendChild(star);

    const duration = 4000 + Math.random() * 4000;

    star.animate([
        {
            transform: "translateY(0) rotate(0deg)",
            opacity: 0
        },
        {
            opacity: 1
        },
        {
            transform: "translateY(-110vh) rotate(360deg)",
            opacity: 0
        }
    ], {
        duration: duration,
        easing: "linear"
    }).onfinish = () => star.remove();
}

// Generate magical stars
setInterval(createStar, 500);

console.log("Our Little World is ready! ❤️");
