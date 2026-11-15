"use strict";

const nmbr = [];
let nmbrEntry = Number(prompt("Enter a number: "));

while (nmbrEntry != 0) {
  nmbr.push(nmbrEntry);
  nmbrEntry = Number(prompt("Enter a number: "));
}

nmbr.sort((a, b) => b - a);

console.log(nmbr);

