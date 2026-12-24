
// START THE SURPRISE

function startSurprise() {

    showScreen("birthday");

    const song =
    document.getElementById("birthdaySong");

    song.volume = 0.5;

    song.play().catch(error => {

        console.log(
            "Music playback requires interaction"
        );

    });

    celebrate();

}



// NAVIGATION BETWEEN SCREENS

function showScreen(screenId) {

    const screens =
    document.querySelectorAll(".screen");

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    document
    .getElementById(screenId)
    .classList.add("active");

    window.scrollTo(0, 0);

}



// FLOATING HEART ANIMATION

function celebrate() {

    const symbols = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "✨",
        "🌸"

    ];

    for (let i = 0; i < 35; i++) {

        const heart =
        document.createElement("div");

        heart.className = "heart";

        heart.innerHTML =
        symbols[
            Math.floor(
                Math.random() * symbols.length
            )
        ];

        heart.style.left =
        Math.random() * 100 + "vw";

        heart.style.animationDuration =
        (3 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 7000);

    }

}