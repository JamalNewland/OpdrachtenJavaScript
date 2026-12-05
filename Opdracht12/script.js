function Multiply() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    document.getElementById("antwoord").innerText = getal1 * getal2;
}

function Divide() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    document.getElementById("antwoord").innerText = getal1 / getal2;
}

function Sum() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    document.getElementById("antwoord").innerText = getal1 + getal2;
}

function Minus() {
    let getal1 = Number(document.getElementById("getal1").value);
    let getal2 = Number(document.getElementById("getal2").value);

    document.getElementById("antwoord").innerText = getal1 - getal2;
}