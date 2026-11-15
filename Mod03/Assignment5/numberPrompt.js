"use strict";

const nmbr = [];

let nmbrEntry = Number(prompt("Enter a number: "));

while (!nmbr.includes(nmbrEntry)) {
  nmbr.push(nmbrEntry);
  nmbrEntry = Number(prompt("Enter a number: "));
}

if (nmbr.includes(nmbrEntry)) {
  console.log("This number has already been given.");
}

nmbr.sort((a, b) => a - b);
console.log(nmbr);
