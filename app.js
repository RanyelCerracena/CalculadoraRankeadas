let calculateBtn = document.getElementById("calculate-btn");
let resultContainer = document.getElementById("result-container");
let resultMessage = document.getElementById("result-message");
let balanceDisplay = document.getElementById("balance-display");
let levelDisplay = document.getElementById("level-display");

calculateBtn.addEventListener("click", function (event) {
  event.preventDefault();
  let wins = document.getElementById("wins").value;
  let losses = document.getElementById("losses").value;

    let result = wins - losses;

  resultContainer.classList.remove("hidden");
  balanceDisplay.textContent = result;

  if (result < 0) {
    resultMessage.textContent = "Saldo inferior a 0";
  } else if (result < 10) {
    levelDisplay.textContent = "Ferro";
  } else if (result > 10 && result <= 20) {
    levelDisplay.textContent = "Bronze";
  } else if (result > 20 && result <= 50) {
    levelDisplay.textContent = "Prata";
  } else if (result > 50 && result <= 80) {
    levelDisplay.textContent = "Ouro";
  } else if (result > 80 && result <= 90) {
    levelDisplay.textContent = "Diamante";
  } else if (result > 90 && result <= 100) {
    levelDisplay.textContent = "Lendário";
  } else if (result >= 101) {
    levelDisplay.textContent = "Imortal";
  }

  resultContainer.classList.add("preview");
});
