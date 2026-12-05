function Multiply() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    if (getal1 > 0 && getal2 > 0) {
        document.getElementById("antwoord").innerText = getal1 * getal2;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}

function Divide() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    if (getal1 > 0 && getal2 > 0) {
        document.getElementById("antwoord").innerText = getal1 / getal2;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}

function Sum() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    if (getal1 > 0 && getal2 > 0) {
        document.getElementById("antwoord").innerText = getal1 + getal2;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}

function Minus() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    if (getal1 > 0 && getal2 > 0) {
        document.getElementById("antwoord").innerText = getal1 - getal2;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}