const winkelmandje = ["Bananen", "Whiskey", "Chips", "Bonen", "Aardappelen"];

// Oefening 1
document.getElementById("oefening1").innerText =
    "Je hebt " + winkelmandje.length + " producten in je winkelmandje.";

// Oefening 2
document.getElementById("oefening2").innerText =
    "Uw producten zijn: " + winkelmandje + ".";

// Oefening 3
document.getElementById("oefening3").innerText =
    winkelmandje[3] + " staat op de vierde plek in uw winkelmandje.";

// Oefening 4
const aangepastWinkelmandje = winkelmandje.slice();

aangepastWinkelmandje[1] = "Bier";

document.getElementById("origineel").innerText =
    "Origineel: " + winkelmandje;

document.getElementById("aangepast").innerText =
    "Aangepast: " + aangepastWinkelmandje;

// Oefening 5
document.getElementById("oefening5").innerText =
    winkelmandje.join(", ");

function addProduct() {
    const invoerveld = document.getElementById("product");
    const productnaam = invoerveld.value.trim();

    if (productnaam !== "") {
        winkelmandje.push(productnaam);

        document.getElementById("oefening5").innerText =
            winkelmandje.join(", ");

        invoerveld.value = "";
    }
}

// Oefening 6
if (winkelmandje.length > 1) {
    document.getElementById("oefening6").innerText =
        winkelmandje.join(", ");
} else {
    document.getElementById("oefening6").innerText =
        "U heeft niet genoeg producten om te tonen.";
}

// Oefening 7
if (winkelmandje.length >= 5 && winkelmandje[4] === "Drop") {
    document.getElementById("oefening7").innerText =
        winkelmandje.join(", ");
} else {
    document.getElementById("oefening7").innerText =
        "U heeft geen Drop in uw winkelmandje.";
}

// Oefening 8
document.getElementById("oefening8").innerText =
    winkelmandje.join(", ");

// Oefening 9
const verwijderdWinkelmandje = winkelmandje.slice();

document.getElementById("voorVerwijderen").innerText =
    "Voor verwijderen: " + verwijderdWinkelmandje.join(", ");

verwijderdWinkelmandje.splice(0, 2);

document.getElementById("naVerwijderen").innerText =
    "Na verwijderen: " + verwijderdWinkelmandje.join(", ");

// Oefening 10
const gesorteerdWinkelmandje = winkelmandje.slice();

gesorteerdWinkelmandje.sort();

document.getElementById("oefening10").innerText =
    gesorteerdWinkelmandje.join(", ");