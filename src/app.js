window.onload = function () {
  generateCard();
};

function generateCard() {

  const suits = [
    { name: "heart", symbol: "♥" },
    { name: "spade", symbol: "♠" },
    { name: "club", symbol: "♣" },
    { name: "diamond", symbol: "♦" }
  ];

  const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  const randomSuit = Math.floor(Math.random() * suits.length);
  const randomValue = Math.floor(Math.random() * values.length);

  const card = document.getElementById("card");
  const topSuit = document.getElementById("top-suit");
  const bottomSuit = document.getElementById("bottom-suit");
  const value = document.getElementById("value");

  card.className = "card";
  card.classList.add(suits[randomSuit].name);

  topSuit.innerHTML = suits[randomSuit].symbol;
  bottomSuit.innerHTML = suits[randomSuit].symbol;
  value.innerHTML = values[randomValue];
}
