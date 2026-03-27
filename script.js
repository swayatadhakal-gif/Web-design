// Welcome Button
function welcomeUser() {
    alert("Welcome to DramaVerse 🎬 Enjoy watching!");
}

// Search Function
document.getElementById("searchInput").addEventListener("keyup", function () {
    let input = this.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(input) ? "flex" : "none";
    });
});

// Click Interaction
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        alert("Playing: " + card.innerText);
    });
});