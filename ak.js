
// ======================================
// PROJECT: HALF PLATE BIRTHDAY SURPRISE
// ======================================


// 1. ELEMENTS

const passwordScreen = document.getElementById("passwordScreen");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordMessage = document.getElementById("passwordMessage");

const opening = document.getElementById("opening");
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

const mainContent = document.getElementById("mainContent");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");


// 2. SECRET PASSWORD

const secretPassword = "2007";

passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (
        passwordInput.value.trim() === secretPassword
    ) {

        passwordMessage.innerText =
            "Correct! Opening your surprise ❤️";

        passwordScreen.classList.add("unlocking");

        setTimeout(() => {

            passwordScreen.style.display = "none";

            opening.classList.add("active");

        }, 900);

    } else {

        passwordMessage.innerText =
            "Oops! Wrong password, my Bacha. Try again! 💗";

        passwordScreen.classList.remove("shake");

        void passwordScreen.offsetWidth;

        passwordScreen.classList.add("shake");

        passwordInput.value = "";

    }

});


// 3. OPEN ENVELOPE AND WEBSITE

openBtn.addEventListener("click", async function() {

    envelope.classList.add("open");
    openBtn.disabled = true;

    setTimeout(() => {

        opening.style.display = "none";
        mainContent.classList.remove("hidden");

        startLetter();
        startCountdown();
        startPetals();

        // Play only the selected song section
        playSongPart();

    }, 900);

});


// 4. PLAY SELECTED SONG SECTION

const startTime = 223; // 3:43
const endTime = 263;   // 4:23

async function playSongPart() {

    bgMusic.pause();

    // Wait until audio metadata is available
    if (bgMusic.readyState < 1) {
        await new Promise(resolve => {
            bgMusic.addEventListener("loadedmetadata", resolve, { once: true });
            bgMusic.load();
        });
    }

    if (bgMusic.duration < endTime) {
        console.error("Audio file is shorter than the selected section.");
        return;
    }

    bgMusic.currentTime = startTime;

    try {
        await bgMusic.play();
        musicBtn.innerText = "♫ Pause Our Song ❤️";
    } catch (error) {
        console.error("Music playback error:", error);
        musicBtn.innerText = "♫ Play Our Song ❤️";
    }
}


// Stop the song at the selected ending

bgMusic.addEventListener("timeupdate", function() {

    if (bgMusic.currentTime >= endTime) {

        bgMusic.pause();
        bgMusic.currentTime = startTime;

        musicBtn.innerText = "♫ Play Our Song ❤️";

    }

});


// Music play/pause button

musicBtn.addEventListener("click", async function() {

    if (bgMusic.paused) {

        if (
            bgMusic.currentTime < startTime ||
            bgMusic.currentTime >= endTime
        ) {
            bgMusic.currentTime = startTime;
        }

        try {
            await bgMusic.play();
            musicBtn.innerText = "♫ Pause Our Song ❤️";
        } catch (error) {
            console.error("Music playback error:", error);
        }

    } else {

        bgMusic.pause();
        musicBtn.innerText = "♫ Play Our Song ❤️";

    }

});



// 6. BIRTHDAY COUNTDOWN

function startCountdown() {

    function updateCountdown() {

        const now = new Date();

        let year = now.getFullYear();

        let birthday = new Date(
            year, 11, 21, 0, 0, 0
        );

        // Find the next December 21
        if (now > birthday && now.getDate() !== 21) {

            birthday = new Date(
                year + 1, 11, 21, 0, 0, 0
            );

        }

        const difference = birthday - now;

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        document.getElementById("days").innerText =
            String(days).padStart(2, "0");

        document.getElementById("hours").innerText =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").innerText =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").innerText =
            String(seconds).padStart(2, "0");

        const status =
            document.getElementById("birthdayStatus");

        if (
            now.getMonth() === 11 &&
            now.getDate() === 21
        ) {

            status.innerText =
                "TODAY IS YOUR DAY, JAAN! 🎂❤️";

        } else {

            status.innerText =
                "Waiting for your special day ♡";

        }

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);

}


// 7. ROMANTIC LOVE LETTER

const letterText = `Happy Birthday, my Jaan!

I don't know how to explain how special you are to me.

You are my favourite smile, my happiness and my little reason to smile every day.

From calling you Half Plate and Ghanti to calling you Jaan and Bacha, every little moment with you is precious.

I hope your life is always filled with happiness, laughter and everything your heart wishes for.

Thank you for being you.

No matter how many birthdays pass, I hope I get to celebrate many more with you.

I love you, my Bacha. ❤️`;

let letterIndex = 0;
let letterStarted = false;

function startLetter() {

    if (letterStarted) return;

    letterStarted = true;

    const letter = document.getElementById("typedLetter");

    function typeNextCharacter() {

        if (letterIndex < letterText.length) {

            const character = letterText.charAt(letterIndex);

            letter.append(
                document.createTextNode(character)
            );

            letterIndex++;

            setTimeout(typeNextCharacter, 40);

        }

    }

    typeNextCharacter();

}


// 8. REASONS WHY I LOVE YOU

const reasons = [

    "Because your smile makes my entire day better. ❤️",

    "Because even your silly little habits are special to me.",

    "Because you make ordinary moments unforgettable.",

    "Because I love calling you my Half Plate.",

    "Because you are my cutest little Ghanti.",

    "Because I can be completely myself with you.",

    "Because you are my Jaan, my Bacha and my happiness.",

    "Because there is nobody else quite like you. ❤️"

];

let reasonIndex = 0;

const reasonBtn = document.getElementById("reasonBtn");

reasonBtn.addEventListener("click", function() {

    const reasonText = document.getElementById("reasonText");

    const reasonNumber = document.getElementById("reasonNumber");

    if (reasonIndex < reasons.length) {

        reasonText.style.opacity = "0";

        setTimeout(() => {

            reasonText.innerText = reasons[reasonIndex];

            reasonNumber.innerText =
                String(reasonIndex + 1).padStart(2, "0") + " / 08";

            reasonText.style.opacity = "1";

        }, 200);

        reasonIndex++;

    } else {

        reasonText.innerText =
            "And I could write a thousand more reasons. I love you! ❤️";

        reasonBtn.innerText = "I Love You Too ♡";

        reasonBtn.disabled = true;

    }

});


// 9. BIRTHDAY CANDLE

document.getElementById("wishBtn")
    .addEventListener("click", function() {

        const flame = document.getElementById("flame");

        const cakeMessage =
            document.getElementById("cakeMessage");

        const finalMessage =
            document.getElementById("finalMessage");

        const finalSubmessage =
            document.getElementById("finalSubmessage");

        const wishBtn =
            document.getElementById("wishBtn");

        if (flame.style.display === "none") return;

        flame.style.display = "none";

        cakeMessage.innerText =
            "Your wish is on its way, my love! ✨";

        finalMessage.style.display = "block";

        finalSubmessage.style.display = "block";

        wishBtn.innerText = "Happy Birthday, Jaan! ❤️";

        wishBtn.disabled = true;

        createHearts();

    });


// 10. FLOATING HEART ANIMATION

function createHearts() {

    const heartEmojis = ["❤️", "💕", "💗", "💖", "♡"];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("div");

        heart.innerText =
            heartEmojis[
                Math.floor(Math.random() * heartEmojis.length)
            ];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.zIndex = "999";

        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        const animation = heart.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform: "translateY(-100vh) rotate(360deg)",
                    opacity: 0
                }

            ],

            {
                duration: 2500 + Math.random() * 2000,
                easing: "ease-out"
            }

        );

        animation.onfinish = () => heart.remove();

    }

}


// 11. FALLING ROSE PETALS

function startPetals() {

    const container =
        document.getElementById("petalContainer");

    function createPetal() {

        const petal = document.createElement("div");

        petal.className = "petal";

        petal.innerText = Math.random() > 0.5 ? "🌸" : "🌷";

        petal.style.left = Math.random() * 100 + "vw";

        petal.style.fontSize =
            (12 + Math.random() * 15) + "px";

        const duration = 6 + Math.random() * 5;

        petal.style.animationDuration = duration + "s";

        container.appendChild(petal);

        setTimeout(() => {

            petal.remove();

        }, duration * 1000);

    }

    // Create a new petal every 600 milliseconds
    setInterval(createPetal, 600);

}
