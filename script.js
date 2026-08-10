/* ========================================= */
/* RAISA ARCHIVE SYSTEM */
/* ========================================= */


/* ========================= */
/* TERMINAL BOOT */
/* ========================= */

const bootScreen = document.getElementById("boot-screen");
const application = document.getElementById("application");
const terminalOutput = document.getElementById("terminal-output");


const bootMessages = [

    "INITIALIZING FOUNDATION SECURE INFORMATION SYSTEM...",
    "LOADING RAISA ARCHIVE MODULE.................... OK",
    "VERIFYING DATABASE INTEGRITY..................... OK",
    "CONNECTING TO FOUNDATION NETWORK................. OK",
    "VERIFYING TERMINAL AUTHORIZATION................. OK",
    "LOADING PERSONNEL DATABASE........................ OK",
    "LOADING CLASSIFICATION PROTOCOLS.................. OK",
    "LOADING ARCHIVE INDEX............................. OK",
    "",
    "TERMINAL AUTHORIZATION ACCEPTED.",
    "ACCESSING RAISA PERSONNEL ARCHIVE..."

];


let messageIndex = 0;


function typeBootMessage() {

    if (messageIndex >= bootMessages.length) {

        setTimeout(() => {

            bootScreen.classList.add("hidden");
            application.classList.add("visible");

        }, 600);

        return;

    }


    const line = document.createElement("div");

    line.textContent =
        bootMessages[messageIndex];

    terminalOutput.appendChild(line);

    messageIndex++;

    setTimeout(
        typeBootMessage,
        90
    );

}


setTimeout(
    typeBootMessage,
    500
);


/* ========================= */
/* PAGE NAVIGATION */
/* ========================= */

const navButtons =
    document.querySelectorAll(
        "[data-page]"
    );


const pages =
    document.querySelectorAll(
        ".page"
    );


function openPage(pageName) {

    pages.forEach(page => {

        page.classList.remove(
            "active-page"
        );

    });


    const target =
        document.getElementById(
            pageName
        );


    if (target) {

        target.classList.add(
            "active-page"
        );

    }


    navButtons.forEach(button => {

        button.classList.remove(
            "active"
        );

        if (
            button.dataset.page ===
            pageName
        ) {

            button.classList.add(
                "active"
            );

        }

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ========================= */
/* NAV BUTTONS */
/* ========================= */

navButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            openPage(
                button.dataset.page
            );

        }
    );

});


/* ========================= */
/* KEYBOARD NAVIGATION */
/* ========================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            openPage("home");

        }

    }
);
