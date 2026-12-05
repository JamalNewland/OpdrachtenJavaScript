function openModal() {
    document.getElementById("modal").style.display = "block";
}

function verifieer() {
    let leeftijd = Number(document.getElementById("leeftijd").value);

    if (leeftijd > 18) {
        window.location.href = "https://www.google.nl";
    } else {
        document.body.style.backgroundColor = "red";
        document.body.innerHTML = "<h1>helaas je bent te jong</h1>";
    }
}