// Variabelen aanmaken
let budget = 100;
let product = 60;

// HTML-element selecteren
let resultaat = document.getElementById("resultaat");

// Controleren of er genoeg geld is
if (budget >= product) {
    resultaat.innerText = "U heeft genoeg geld!";
    resultaat.style.color = "green";
} else {
    resultaat.innerText = "Helaas, te weinig geld";
    resultaat.style.color = "red";
}
