
function kleur_aanpassen() {
    let titel = document.getElementById("titel");

    if (titel.textContent === "Welkom op mijn website") {
        titel.textContent = "Inhoud aangepast!";
    } else {
        titel.textContent = "Welkom op mijn website";
    }
}


