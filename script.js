/* =====================================
   ЯЗЫК
===================================== */

let currentLanguage =
    localStorage.getItem("weddingLanguage") || "ru";

const languageButton =
    document.getElementById("languageButton");

function changeLanguage() {

    currentLanguage =
        currentLanguage === "ru" ? "kz" : "ru";

    localStorage.setItem(
        "weddingLanguage",
        currentLanguage
    );

    document.querySelectorAll("[data-ru]").forEach(element => {

        element.textContent =
            element.dataset[currentLanguage];

    });

    languageButton.textContent =
        currentLanguage === "ru" ? "KZ" : "RU";
}

languageButton.addEventListener(
    "click",
    changeLanguage
);


/* =====================================
   ОБРАТНЫЙ ОТСЧЁТ
===================================== */

const weddingDate =
    new Date(
        "2026-12-22T18:00:00+05:00"
    ).getTime();


function updateCountdown() {

    const now = new Date().getTime();

    let difference =
        weddingDate - now;

    if (difference < 0) {
        difference = 0;
    }

    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            difference %
            (1000 * 60 * 60 * 24) /
            (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            difference %
            (1000 * 60 * 60) /
            (1000 * 60)
        );

    const seconds =
        Math.floor(
            difference %
            (1000 * 60) /
            1000
        );


    document.getElementById("days")
        .textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours")
        .textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes")
        .textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds")
        .textContent =
        String(seconds).padStart(2, "0");
}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);


/* =====================================
   МУЗЫКА
===================================== */

const music =
    document.getElementById("music");

const musicButton =
    document.getElementById("musicButton");


musicButton.addEventListener(
    "click",
    async () => {

        if (music.paused) {

            try {

                await music.play();

                musicButton.textContent = "Ⅱ";

            } catch (error) {

                alert(
                    "Добавь файл music.mp3 рядом с index.html"
                );

            }

        } else {

            music.pause();

            musicButton.textContent = "♫";
        }

    }
);


/* =====================================
   СНЕГ
===================================== */

const snow =
    document.getElementById("snow");


function createSnow() {

    for (let i = 0; i < 70; i++) {

        const flake =
            document.createElement("span");

        flake.className =
            "snowflake";

        flake.innerHTML =
            Math.random() > 0.25
                ? "•"
                : "❄";


        flake.style.left =
            Math.random() * 100 + "%";


        flake.style.fontSize =
            Math.random() * 9 + 5 + "px";


        flake.style.animationDuration =
            Math.random() * 8 + 7 + "s";


        flake.style.animationDelay =
            "-" + Math.random() * 15 + "s";


        flake.style.setProperty(
            "--move",
            Math.random() * 160 - 80 + "px"
        );


        snow.appendChild(flake);
    }
}

createSnow();


/* =====================================
   АНИМАЦИЯ ПОЯВЛЕНИЯ
===================================== */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";
                }

            });

        },
        {
            threshold: 0.15
        }
    );


document
    .querySelectorAll(
        ".section, .card, .timeline-item"
    )
    .forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(30px)";

        element.style.transition =
            "all 1s ease";

        observer.observe(element);

    });