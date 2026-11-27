// Budget vragen aan de gebruiker
let budget = Number(prompt("Hoeveel geld heeft u?"));

// Vaste productprijs
let product = 60;

// HTML-element selecteren
let resultaat = document.getElementById("resultaat");

// Budget controleren
if (budget >= product) {
    resultaat.innerText = "U heeft genoeg geld!";
    resultaat.style.color = "green";
} else {
    resultaat.innerText = "Helaas, te weinig geld";
    resultaat.style.color = "red";
}