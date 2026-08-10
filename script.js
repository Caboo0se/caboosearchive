/* ============================================================
   RAISA ARCHIVE
   JAVASCRIPT
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    const bootScreen = document.getElementById("boot-screen");
    const archive = document.getElementById("archive");

    const progressBar = document.getElementById("progress-bar");
    const connectionStatus = document.getElementById("connection-status");
    const enterButton = document.getElementById("enter-button");

    const statusLines = [
        document.getElementById("status-1"),
        document.getElementById("status-2"),
        document.getElementById("status-3"),
        document.getElementById("status-4"),
        document.getElementById("status-5")
    ];

    let progress = 0;


    /* ========================================================
       BOOT SEQUENCE
    ======================================================== */

    const bootSequence = setInterval(() => {

        progress += Math.random() * 8;

        if (progress >= 100) {
            progress = 100;

            clearInterval(bootSequence);

            completeBoot();
        }

        progressBar.style.width = `${progress}%`;

        updateStatusLines(progress);

    }, 180);


    function updateStatusLines(progress) {

        const thresholds = [15, 35, 55, 75, 92];

        statusLines.forEach((line, index) => {

            if (progress >= thresholds[index]) {

                line.parentElement.classList.add("complete");

                const value =
                    line.parentElement.querySelector(".status-value");

                value.textContent = "OK";

            }

        });

    }


    function completeBoot() {

        connectionStatus.textContent = "ARCHIVE READY";

        connectionStatus.classList.add("connected");

        enterButton.classList.add("visible");

    }


    /* ========================================================
       ENTER ARCHIVE
    ======================================================== */

    enterButton.addEventListener("click", () => {

        bootScreen.classList.add("closing");

        setTimeout(() => {

            bootScreen.style.display = "none";

            archive.classList.remove("hidden");

        }, 650);

    });


    /* ========================================================
       NAVIGATION
    ======================================================== */

    const navigationButtons =
        document.querySelectorAll(".nav-button");

    const sections =
        document.querySelectorAll(".page-section");


    navigationButtons.forEach(button => {

        button.addEventListener("click", () => {

            const target =
                button.dataset.section;

            openSection(target);

        });

    });


    function openSection(target) {

        navigationButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.section === target
            );

        });


        sections.forEach(section => {

            section.classList.toggle(
                "active-section",
                section.id === target
            );

        });


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* ========================================================
       QUICK NAVIGATION CARDS
    ======================================================== */

    const quickCards =
        document.querySelectorAll(".quick-card");


    quickCards.forEach(card => {

        card.addEventListener("click", () => {

            const target =
                card.dataset.sectionTarget;

            openSection(target);

        });

    });


    /* ========================================================
       REDACTION HOVER EFFECT
    ======================================================== */

    const redactions =
        document.querySelectorAll(".redacted");


    redactions.forEach(redaction => {

        redaction.addEventListener("mouseenter", () => {

            redaction.style.filter =
                "blur(2px)";

        });


        redaction.addEventListener("mouseleave", () => {

            redaction.style.filter =
                "blur(0.4px)";

        });

    });


});
