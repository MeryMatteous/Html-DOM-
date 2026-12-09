//Core Variables
let count= 0;
let increasePerClick=500;
const winningScore=10000;
let entries:=[]; //Array


//References
const text = document.getElementById("text");
const button0 = document.getElementById("button0");
const resetButton = document.getElementById("buttonReset");
const textInput = document.getElementById("textInput");
const warning = document.getElementById("warning");
const saveButton = document.getElementById("saveButton");

// Events
saveButton.addEventListener("click", () =>{
  storeInput();
  showInput();
});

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

textInput.addEventListener("focusout", () =>{
  console.log(checkInput(textInput.value));

  if(checkInput(textInput.value)){
        warning.innerText = "Invalid!"
  else
    warning.innerText = "!";
  }
});


//Functions
function checkInput(personnummer){
  let warningText:document.createElement(tagName:"p");
  warningText.innerHTML=>"personnummer";
  return personnummer.length === 10 || personnummer.length === 12;
}

}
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
function storeInput(){
  entries.push(textInput.value);
}

function showInput(){
  entries.forEach(entry)=>{
    console.log(entry);
  });
