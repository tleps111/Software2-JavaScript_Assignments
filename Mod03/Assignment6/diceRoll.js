"use strict";

function diceRoll() {
  let rollResult = Math.floor(Math.random() * 6) + 1;
  return rollResult;
}

let rollResult;

do {
  rollResult = diceRoll();
  console.log(rollResult);

  const listItem = document.createElement("li");
  listItem.textContent = rollResult;
  document.querySelector("#rollDice").appendChild(listItem);
} while (rollResult !== 6);
