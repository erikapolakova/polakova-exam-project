/* PLACE CARDS (arrows only show on the phone) */

const cards = document.querySelectorAll(".place");

let current = 1; /* cavango is the second card */

function changeCard(direction) {
    cards[current].classList.remove("active");
    current = (current + direction + 3) % 3;
    cards[current].classList.add("active");
}

/* TEA CULTURE POPUPS */

function closePopUps() {
    var popups = document.querySelectorAll(".popup-content");

    popups.forEach(function(popup) {
        popup.classList.remove("show");
    });
}

function popUp(event, id) {
    event.stopPropagation();
    closePopUps();
    document.getElementById(id).classList.add("show");
}

/* clicking outside a popup closes it */
document.addEventListener("click", function(event) {
    if (!event.target.closest(".popup-content")) {
        closePopUps();
    }
});
