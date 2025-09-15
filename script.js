let money = 0;
let perClick = 5;
let upgradeCost = 50;

const moneyDisplay = document.getElementById("money");
const perClickDisplay = document.getElementById("perClick");
const upgradeCostDisplay = document.getElementById("upgradeCost");

document.getElementById("clickBtn").addEventListener("click", () => {
  money += perClick;
  moneyDisplay.textContent = money;
});

document.getElementById("upgradeBtn").addEventListener("click", () => {
  if (money >= upgradeCost) {
    money -= upgradeCost;
    perClick += 5;
    upgradeCost = Math.floor(upgradeCost * 1.5);

    moneyDisplay.textContent = money;
    perClickDisplay.textContent = perClick;
    upgradeCostDisplay.textContent = upgradeCost;
  } else {
    alert("Not enough money!");
  }
});