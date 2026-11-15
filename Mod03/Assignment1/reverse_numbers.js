"use strict";

const nmbr1 = prompt("Enter 1. number: ");
const nmbr2 = prompt("Enter 2. number: ");
const nmbr3 = prompt("Enter 3. number: ");
const nmbr4 = prompt("Enter 4. number: ");
const nmbr5 = prompt("Enter 5. number: ");

const nmbrs = [nmbr1, nmbr2, nmbr3, nmbr4, nmbr5];

for (let i = 4; i >= 0; i--) {
  console.log(nmbrs[i]);
}
