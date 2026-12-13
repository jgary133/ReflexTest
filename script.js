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
const resultsScreen =
document.querySelector(".results-screen");
const averageResult =
document.querySelector(".average-result");
const bestResult =
document.querySelector(".best-result");
const roundResults =
document.querySelector(".round-results");
const restartButton =
document.querySelector(".restart-button");
let startTime;
let timeoutId;
let isWaiting = false;
let isReady = false;
let currentRound = 1;
let reactionTimes = [];
const roundCounter =
document.querySelector(".round-counter");

//Start test

startButton.addEventListener("click", ()=> {
    startScreen.hidden = true;
    testScreen.hidden = false;

    startRound();
});
    reactionArea.addEventListener("click", () => {
        //Detect an early click
        if (isWaiting) {
            clearTimeout(timeoutId);
            isWaiting = false;
    reactionArea.querySelector("h2").textContent = "Too soon!";
            testInstruction.textContent =
            "Wait for the next attempt.";
            setTimeout(() => {
                reactionArea.querySelector("h2").textContent = "Wait for the green screen";
                startRound();
            }, 1000);
            return;
        }

        //Measure reaction time
        if (isReady) {
            const reactionTime =
            Math.round(performance.now() - startTime);
            reactionTimes.push(reactionTime);

            isReady = false;
            reactionArea.querySelector("h2").textContent = `${reactionTime} ms`;
            testInstruction.textContent = "Reaction time";
            if (currentRound < 5) {
                setTimeout(() => {
                    currentRound++;
                    roundCounter.textContent = `Round ${currentRound} / 5`;
                    reactionArea.querySelector("h2").textContent = "Wait for the green screen";
                    startRound();
                }, 1500);
            } else {
                showResults();
            }
        }
    });

//Start round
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
function showResults () {
    testScreen.hidden = true;
    resultsScreen.hidden = false;
    const totalTime = reactionTimes.reduce((sum,time) => sum + time, 0);
    const averageTime = Math.round(totalTime / reactionTimes.length);
    const bestTime = Math.min(...reactionTimes);
    averageResult.textContent = `${averageTime} ms`;
    bestResult.textContent = `${bestTime} ms`;
    roundResults.innerHTML = "";
    reactionTimes.forEach((time, index) => {
        const resultItem =
        document.createElement("div");
        resultItem.className = "round-result-item";
        resultItem.textContent = `Round ${index + 1}: ${time} ms`;
        roundResults.appendChild(resultItem);
    })
} 

//Restart the test
restartButton.addEventListener("click", () => {
    clearTimeout(timeoutId);
    currentRound = 1;
    reactionTimes = [];
    isWaiting = false;
    isReady = false;
    roundCounter.textContent = "Round 1 / 5";
    reactionArea.querySelector("h2").textContent = "Wait for the green screen";
    testInstruction.textContent = "Wait for green...";
    reactionArea.style.background = "#B83C48";
    resultsScreen.hidden = true;
    testScreen.hidden = false;
    startRound();
});

//Spacebar control
document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && !testScreen.hidden && !event.repeat) {
        event.preventDefault();
        reactionArea.click();
    }
});