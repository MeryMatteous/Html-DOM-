//Core Variables
let count= 0;
let increasePerClick=500;
const winningScore=10000;

//References
const text = document.getElementById("text");
const button0 = document.getElementById("button0");

// Events
button0.addEventListener("click", () => {
  changeText();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
});  //Code runs here.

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
  }
}


