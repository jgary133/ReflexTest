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
let currentRound = 1;
let reactionTimes = [];
const roundCounter =
document.querySelector(".round-counter");

//Start test

startButton.addEventListener("click", ()=> {
    startScreen.hidden = true;
    testScreen.hidden = false;

    startRound();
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
                testInstruction.textContent = "Test completed!";
                reactionArea.querySelector("h2").textContent = "All 5 rounds completed!";
            }
        }
    });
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