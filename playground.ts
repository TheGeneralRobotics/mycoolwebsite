// Counter Program Asset
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");

let count = 0;

increaseBtn.onclick = function() {
    count++;
    countLabel.textContent = count;
}
decreaseBtn.onclick = function() {
    count--;
    countLabel.textContent = count;
}
resetBtn.onclick = function() {
    count = 0;
    countLabel.textContent = count;
}

// Number Generator Asset
const rollbuttons = document.getElementById("rollbuttons");
const rolllabel = document.getElementById("rolllabel");
const min = 1;
const max = 6;
let randomNum;

rollbuttons.onclick = function() {
    randomNum = Math.floor(Math.random() * max) + min;
    rolllabel.textContent = randomNum;
}
resetroll.onclick = function() {
    rolllabel.textContent = "?";
}
const htmlLogo = document.getElementById("htmlLogo");
const cssLogo = document.getElementById("cssLogo");
const jsLogo = document.getElementById("jsLogo");

