const startScreen =
document.querySelector(".start-screen");
const testScreen =
document.querySelector(".test-screen");
const startButton =
document.querySelector(".start-button");
const reactionArea =
document.querySelector(".reaction-area");
const testInstruction =
document.querySelector(".test-instruction");
let startTime;
let timeoutId;
let isWaiting = false;
let isReady = false;

//Start test

startButton.addEventListener("click", ()=> {
    startScreen.hidden = true;
    testScreen.hidden = false;

    startRound();
});
function startRound() {
    isWaiting = true;
    isReady = false;

    testInstruction.textContent = "Wait for green...";
    reactionArea.style.background = 
    "#B83C48";
    const randomDelay = Math.random() * 3000 + 2000;
    timeoutId = setTimeout(() => {
        reactionArea.style.backgroundColor = "#269B79";
        reactionArea.querySelector("h2").textContent = "CLICK NOW!";
        testInstruction.textContent = "React now!";
        startTime = performance.now();
        isWaiting = false;
        isReady = true;
    }, randomDelay);
}