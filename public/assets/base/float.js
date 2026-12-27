document.addEventListener("DOMContentLoaded", () => {
    // Configuration
    const IMAGE_TEXTURE = "assets/media/heart.gif";
    const SOUND_FILE = "https://files.catbox.moe/psj9yf.mp3";
    const SOUND_VOLUME = 0.5;
    const MIN_SIZE = 30;
    const MAX_SIZE = 70;
    const MIN_DURATION = 4;
    const MAX_DURATION = 7;
    const OPACITY = 0.7;

    const buttons = document.querySelectorAll(".float-button");

    if (!buttons.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    function playSound() {
        const audio = new Audio(SOUND_FILE);
        audio.volume = SOUND_VOLUME;
        audio.play().catch(() => {});
    }

    function spawnImage() {
        if (reducedMotion.matches) {
            return;
        }

        const image = document.createElement("img");

        image.src = IMAGE_TEXTURE;
        image.className = "birthday-balloon floating-image";
        image.alt = "";
        image.draggable = false;
        image.setAttribute("aria-hidden", "true");

        image.style.left = `${random(5, 95)}%`;
        image.style.bottom = `-${MAX_SIZE}px`;
        image.style.width = `${random(MIN_SIZE, MAX_SIZE)}px`;
        image.style.opacity = OPACITY;

        image.style.animationDuration =
            `${random(MIN_DURATION, MAX_DURATION)}s`;

        image.addEventListener("animationend", () => {
            image.remove();
        }, { once: true });

        document.body.appendChild(image);
    }

    buttons.forEach(button => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            playSound();
            spawnImage();
        });
    });
});
