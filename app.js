// Selecting an element from the DOM (Document Object Model)
const counterText = document.getElementById("count");
const button = document.getElementById("clickBtn");
const resetBtn = document.getElementById("resetBtn");
const changeText = document.getElementById("changeText");
const changeBtn = document.getElementById("changeBtn");
const doubleText = document.getElementById("doubleText");
const doubleBtn = document.getElementById("doubleBtn");
const changeBack = document.getElementById("changeBack");
const background = document.getElementById("background");
const emojiText = document.getElementById("emojiText");
const addEmoji = document.getElementById("addEmoji");
const hiddenText = document.getElementById("hiddenText");
const toggleBtn = document.getElementById("toggleBtn");

// A variable to store the count
let count = 0;
let number = 5;

const randomColors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"];
const emojis = ["🎉", "😂", "🚀", "🔥", "🍕", "🌟"];

// Event listener for button clicks
button.addEventListener("click", function () {
  console.log("The button was clicked.");
  count++;

  console.log("The current cound is: ", count);

  const randomColor =
    randomColors[Math.floor(Math.random() * randomColors.length)];

  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

  // Update text with a template literal
  counterText.textContent = `Clicks: ${count} ${randomEmoji}`;

  // Update style
  counterText.style.color = randomColor;
});

// RESET BUTTON
resetBtn.addEventListener("click", () => {
  console.log("The reset button was clicked.");
  count = 0; // set count to 0
  number = 5;
  emojiText.textContent = "";
  background.style.backgroundColor = "white";
  changeText.textContent = "This is the original text";

  counterText.textContent = `Clicks: ${count}`; // Update the display
  counterText.style.color = "black"; // reset text color
  doubleText.textContent = `Number: ${number}`;
  console.log("The count has been reset.");
});

// CHANGE TEXT BUTTON
changeBtn.addEventListener("click", () => {
  console.log("The change text button has been clicked.");

  changeText.textContent = `Hello JavaScript!`;
  console.log("The text has been changed.");
});

// DOUBLE NUMBER BUTTON
doubleBtn.addEventListener("click", () => {
  console.log("The double it button was clicked");

  doubleText.textContent = `Number: ${(number *= 2)}`;
  console.log("The number has been doubled.");
});

// CHANGE BACKGROUND COLOR
changeBack.addEventListener("click", () => {
  console.log("The change background button was clicked.");

  const rand = randomColors[Math.floor(Math.random() * randomColors.length)];

  background.style.backgroundColor = rand;
});

// ADD EMOJI BUTTON
addEmoji.addEventListener("click", () => {
  const randEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  emojiText.textContent += randEmoji + " ";
});

// HIDE TEXT BUTTON
