
// =========================================================
// NUMBER COUNTER
// =========================================================

const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");

if (decreaseBtn && resetBtn && increaseBtn && countLabel) {

    let count = 0;

    increaseBtn.onclick = function () {
        count++;
        countLabel.textContent = count;
    };

    decreaseBtn.onclick = function () {
        count--;
        countLabel.textContent = count;
    };

    resetBtn.onclick = function () {
        count = 0;
        countLabel.textContent = count;
    };
}


// =========================================================
// DICE ROLLER
// =========================================================

const rollButton = document.getElementById("rollButton");
const resetRollButton = document.getElementById("resetRollButton");
const rollLabel = document.getElementById("rollLabel");

if (rollButton && resetRollButton && rollLabel) {

    const min = 1;
    const max = 6;

    rollButton.onclick = function () {
        const randomNumber =
            Math.floor(Math.random() * (max - min + 1)) + min;

        rollLabel.textContent = randomNumber;
    };

    resetRollButton.onclick = function () {
        rollLabel.textContent = "?";
    };
}



// =========================================================
// TECHNOLOGY LOGOS
// =========================================================

const htmlLogo = document.getElementById("htmlLogo");
const cssLogo = document.getElementById("cssLogo");
const jsLogo = document.getElementById("jsLogo");

