let getal = 0;

function klik() {
    getal = getal + 1;

    if (getal === 10) {
        getal = 0;
    }

    document.getElementById("getal").innerText = getal;
}