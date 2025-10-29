
const squares = document.querySelectorAll(".square");
const mole = document.querySelector(".mole");
const score = document.querySelector("#score");
const timeLeft = document.querySelector("#time-left");

let hitPosition;
let timeId = null;
let result = 0;
let currentTime = 10;

function randomsquare () {
    squares.forEach((square) => {
        square.classList.remove("mole");
    });
    let randomSquare = squares[Math.floor(Math.random()*9)];
    randomSquare.classList.add("mole");
    hitPosition = randomSquare.id;
}

squares.forEach((square) =>{
    square.addEventListener("click", () => {
        if(square.id == hitPosition) {
            result++;
            score.textContent = result;
            hitPosition = null;
        }
    })
})

function moveMole() {
    timeId = setInterval(randomsquare,500)
}

moveMole()

function countDown() {
    currentTime--;
    timeLeft.textContent = currentTime
    if(currentTime == 0) {
        clearInterval(countDownTimeId);
        clearInterval(timeId);
        alert("Game over ! Your final score is" + result);
    }
}

let countDownTimeId = setInterval(countDown, 1000)