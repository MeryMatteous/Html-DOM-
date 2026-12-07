//Core Variables
let count= 0;
let increasePerClick=500;
const winningScore=10000;

//References
const text = document.getElementById("text");
const button0 = document.getElementById("button0");
const resetButton = document.getElementById("buttonReset");

// Events
button0.addEventListener("click", () => {
  changeText();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
  updateColor();
});  //Code runs here.

resetButton.addEventListener("click", () => {
resetGame();
updateNumber();
updateColor()
});

button0.addEventListener("mouseover", () => {
  console.log("mouseover");
});


//Functions
function increaseNumber(increment) {
  count+= increment;
}

function updateNumber() {
  text.innerText = count.toString();
}

function changeText() {
  button0.innerText = "Ouch!";
}
function scoreCheck() {
  if (count>=winningScore) {
    text.innerText = "You Win!";
    button0.disabled=true;
  }
}

function resetGame() {
  count=0;
  resetButton.diasabled=false;
  text.innerText = "Click Me!";
}

function updateColor() {
  if (count >= winningScore) {
    text.style.color = "green";
  } else if (count >= 7500) {
    text.style.color = "red";
  } else if (count >= 5000) {
    text.style.color = "orange";
  } else if (count >= 2500) {
    text.style.color = "purple";
  } else {
    text.style.color = "black";
  }
}
