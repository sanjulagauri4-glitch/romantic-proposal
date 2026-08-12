/* =========================
   CHANGE STEP
========================= */

function nextStep(number) {

    const currentStep =
        document.querySelector(".step.active");

    if (currentStep) {
        currentStep.classList.remove("active");
    }

    const nextStep =
        document.getElementById("step" + number);

    if (nextStep) {

        nextStep.classList.add("active");

        window.scrollTo(0, 0);
    }


    /* Start letter */

    if (number === 3) {

        typeLetter();
    }

}


/* =========================
   ROMANTIC LETTER
========================= */

const message = `
My love,

I don't know if I have ever found
the perfect words to explain
what you mean to me.

But I want you to know something...

Every conversation with you,
every smile,
every little moment...

means more to me than you probably realize.

You make ordinary days feel special.

And somewhere along the way,
you became someone
I never want to lose.

I don't want just one beautiful moment
with you.

I want many.

I want the laughs,
the late-night conversations,
the silly moments,
the adventures,
and everything life decides
to put in front of us.

So today,
I decided to ask you something
from the bottom of my heart.

❤️
`;

let letterStarted = false;

function typeLetter() {

    if (letterStarted) {
        return;
    }

    letterStarted = true;

    const text =
        document.getElementById("letterText");

    let index = 0;


    function type() {

        if (index < message.length) {

            const character =
                message.charAt(index);

            if (character === "\n") {

                text.innerHTML += "<br>";

            } else {

                text.innerHTML += character;
            }

            index++;

            setTimeout(type, 30);
        }
    }

    type();
}


/* =========================
   YES BUTTON
========================= */

function sayYes() {

    nextStep(7);

    createCelebrationHearts();

}


/* =========================
   MOVING "NOT YET" BUTTON
========================= */

function moveNoButton(button) {

    button.style.position = "fixed";

    const padding = 20;

    const maxX =
        window.innerWidth -
        button.offsetWidth -
        padding;

    const maxY =
        window.innerHeight -
        button.offsetHeight -
        padding;

    const x =
        Math.max(
            padding,
            Math.random() * maxX
        );

    const y =
        Math.max(
            padding,
            Math.random() * maxY
        );

    button.style.left =
        x + "px";

    button.style.top =
        y + "px";
}


/* =========================
   FLOATING HEARTS
========================= */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add(
        "floating-heart"
    );

    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💘",
        "💞"
    ];

    heart.innerHTML =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        15 +
        Math.random() * 30 +
        "px";

    heart.style.animationDuration =
        5 +
        Math.random() * 6 +
        "s";

    document
        .querySelector(".hearts")
        .appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 11000);
}


/* Create hearts continuously */

setInterval(
    createHeart,
    600
);


/* =========================
   BIG CELEBRATION
========================= */

function createCelebrationHearts() {

    for (
        let i = 0;
        i < 60;
        i++
    ) {

        setTimeout(() => {

            createHeart();

        }, i * 80);
    }
}