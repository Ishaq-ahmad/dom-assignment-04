
// ======================================
// TASK 1: ADD A CLASS
// ======================================

// Select paragraph and button
let myParagraph = document.getElementById("myParagraph");
let addBtn = document.getElementById("addBtn");

// Add highlight class when button is clicked
addBtn.onclick = function () {

    myParagraph.classList.add("highlight");

};


// ======================================
// TASK 2: REMOVE A CLASS
// ======================================

let removeBtn = document.getElementById("removeBtn");

// Remove highlight class when button is clicked
removeBtn.onclick = function () {

    myParagraph.classList.remove("highlight");

};


// ======================================
// TASK 3: TOGGLE A CLASS
// ======================================

let toggleBtn = document.getElementById("toggleBtn");

// Add class if absent, remove it if present
toggleBtn.onclick = function () {

    myParagraph.classList.toggle("highlight");

};


// ======================================
// TASK 4: CHECK CLASS EXISTS
// ======================================

let checkBtn = document.getElementById("checkBtn");

// Check whether paragraph has highlight class
checkBtn.onclick = function () {

    let result = myParagraph.classList.contains("highlight");

    if (result === true) {
        alert("Class exists");
    } else {
        alert("Class not exists");
    }

};


// ======================================
// TASK 5: BUTTON ACTIVE STATE
// ======================================

let buyBtn = document.getElementById("buyBtn");

// Toggle active-btn class when clicked
buyBtn.onclick = function () {

    buyBtn.classList.toggle("active-btn");

};


// ======================================
// TASK 6: DARK MODE
// ======================================

let darkModeBtn = document.getElementById("darkModeBtn");

// Toggle dark-mode class on body
darkModeBtn.onclick = function () {

    document.body.classList.toggle("dark-mode");

};
