"use strict";

const namesOfDogs = [];

for (let i = 0; i < 6; i++) {
  namesOfDogs.push(prompt("Enter the name of your dog: "));
}

namesOfDogs.sort();
namesOfDogs.reverse();

let dogList = "";
for (let i = 0; i < namesOfDogs.length; i++) {
  dogList += "<li>" + namesOfDogs[i] + "</li>";
}

document.querySelector("#dogList").innerHTML = dogList;
