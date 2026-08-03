// Aryan University Management System

function showMessage(section) {
    alert("Welcome to Aryan University!\n\nYou opened: " + section);
}

// Open buttons
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", function () {
        const title = this.parentElement.querySelector("h2").innerText;
        showMessage(title);
    });
});

// Welcome message
console.log("Aryan University Management System Loaded Successfully.");
// Aryan University Management System

console.log("Aryan University Management System Loaded");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        console.log(button.innerText + " clicked");
    });
});

// Welcome Alert (सिर्फ Home Page पर)
if (window.location.pathname.includes("index.html") || window.location.pathname.endsWith("/")) {
    setTimeout(() => {
        alert("Welcome to Aryan University Management System");
    }, 500);
}