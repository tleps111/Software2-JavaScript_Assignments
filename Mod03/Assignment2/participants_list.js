"use strict";

const numberOfParticipants = prompt("Enter the number of participants: ");
const participants = [];
for (let i = 0; i < numberOfParticipants; i++) {
  const par_name = prompt("Enter the name of the participant: ");
  participants.push(par_name);
}

participants.sort();

let listHTML = "";
for (let i = 0; i < participants.length; i++) {
  listHTML += "<li>" + participants[i] + "</li>";
}

document.querySelector("#participantsList").innerHTML = listHTML;
