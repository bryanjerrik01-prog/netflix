
function playMovie(name) {
    alert("Playing " + name);
}

function searchMovie() {
    let input = document.getElementById("search")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        let name = card.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}