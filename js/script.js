
// PUBLICATION

const scenes = document.querySelectorAll(".scene");

const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

const aboutButton = document.getElementById("about-button");
const folio = document.getElementById("folio");

const pageNumbers = [
    "00",
    "01–02",
    "03–04"
];

let currentPage = 0;


// SHOW PAGE

function showPage(index) {

    if (index < 0 || index >= scenes.length) {
        return;
    }

    scenes.forEach((scene, i) => {

        const isActive = i === index;

        scene.classList.toggle("active", isActive);
        scene.hidden = !isActive;

    });

    currentPage = index;

    folio.textContent = pageNumbers[currentPage];

    prevButton.disabled = currentPage === 0;

    nextButton.disabled =
        currentPage === scenes.length - 1;

}


// NEXT PAGE

function nextPage() {

    showPage(currentPage + 1);

}


// PREVIOUS PAGE

function previousPage() {

    showPage(currentPage - 1);

}


// NAVIGATION BUTTONS

nextButton.addEventListener("click", nextPage);

prevButton.addEventListener("click", previousPage);


// ABOUT BUTTON

aboutButton.addEventListener("click", () => {

    showPage(2);

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        event.preventDefault();
        nextPage();

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();
        previousPage();

    }

});


// CUSTOM CURSOR

const cursor = document.querySelector(".cursor");

const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

document.addEventListener("pointermove", (event) => {

    if (!finePointer.matches ||
        event.pointerType !== "mouse") {

        document.body.classList.remove("cursor-ready");
        return;

    }

    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;

    cursor.style.transform = "translate(-50%, -50%)";

    document.body.classList.add("cursor-ready");

});

document.documentElement.addEventListener(
    "pointerleave",
    () => {

        document.body.classList.remove("cursor-ready");

    }
);

window.addEventListener("blur", () => {

    document.body.classList.remove("cursor-ready");

});


// INITIAL PAGE

showPage(0);
