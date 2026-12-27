
document.addEventListener("DOMContentLoaded", () => {
    // Configuration
    const BIRTH_DATE = "2006-04-25:-3";
    const BALLOON_TEXTURE = "assets/media/balloon.png";
    const BALLOON_COUNT = 30;
    const BALLOON_MIN_SIZE = 30;
    const BALLOON_MAX_SIZE = 70;
    const BALLOON_OPACITY = 0.7;
    const FORCE_BIRTHDAY = false;

    const [date, offset] = BIRTH_DATE.split(":");
    const [year, month, day] = date.split("-").map(Number);

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const ageElement = document.getElementById("age");
    let overlay = null;

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    function createBalloons() {
        if (overlay || reducedMotion.matches) return;

        overlay = document.createElement("div");
        overlay.id = "birthday-overlay";
        overlay.setAttribute("aria-hidden", "true");

        for (let i = 0; i < BALLOON_COUNT; i++) {
            const balloon = document.createElement("img");
            const duration = random(12, 25);

            balloon.src = BALLOON_TEXTURE;
            balloon.className = "birthday-balloon";
            balloon.alt = "";
            balloon.draggable = false;

            balloon.style.left = `${random(0, 100)}%`;
            balloon.style.width =
                `${random(BALLOON_MIN_SIZE, BALLOON_MAX_SIZE)}px`;

            balloon.style.opacity = BALLOON_OPACITY;
            balloon.style.animationDuration = `${duration}s`;
            balloon.style.animationDelay = `${-random(0, duration)}s`;

            balloon.style.setProperty(
                "--sway",
                `${random(-60, 60)}px`
            );

            overlay.appendChild(balloon);
        }

        document.body.appendChild(overlay);
    }

    function removeBalloons() {
        if (overlay) {
            overlay.remove();
            overlay = null;
        }
    }

    function updateAge() {
        const now = new Date(
            Date.now() + Number(offset) * 3600000
        );

        const currentMonth = now.getUTCMonth() + 1;
        const currentDay = now.getUTCDate();

        let age = now.getUTCFullYear() - year;

        if (
            currentMonth < month ||
            (currentMonth === month && currentDay < day)
        ) {
            age--;
        }

        if (ageElement && ageElement.textContent !== String(age)) {
            ageElement.textContent = String(age);
        }

        const isBirthday =
            currentMonth === month && currentDay === day;

        if ((isBirthday || FORCE_BIRTHDAY) && !reducedMotion.matches) {
            createBalloons();
        } else {
            removeBalloons();
        }
    }

    updateAge();
    setInterval(updateAge, 1000);
});
