const closedFace = document.querySelector(".closed");
const openFace = document.querySelector(".open");

function showOpenFace() {
    if (closedFace.classList.contains("closed")) {
        openFace.classList.add("active");
        closedFace.classList.remove("active");
    }
}

function showClosedFace() {
    if (openFace.classList.contains("open")) {
        closedFace.classList.add("active");
        openFace.classList.remove("active");
    }
}