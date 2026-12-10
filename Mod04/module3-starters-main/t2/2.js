"use strict";

const target = document.querySelector("#target");

// Create the first item
const firstItem = document.createElement("li");
firstItem.textContent = "First item";
target.appendChild(firstItem);

// Create the second item
const secondItem = document.createElement("li");
secondItem.textContent = "Second item";
secondItem.classList.add("my-item");
target.appendChild(secondItem);

// Create the third item
const thirdItem = document.createElement("li");
thirdItem.textContent = "Third item";
target.appendChild(thirdItem);