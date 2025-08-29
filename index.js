function rollDice() {
  var number = Math.floor(Math.random() * 6) + 1; // random 1–6
  var dice = document.getElementById("dice");
  dice.innerHTML = ""; // purana clear karo

  // if/else ke zariye dice dots banao
  if (number === 1) {
    dice.innerHTML = '<div></div><div></div><div></div>' +
                     '<div></div><div class="dot"></div><div></div>' +
                     '<div></div><div></div><div></div>';
  } 
  else if (number === 2) {
    dice.innerHTML = '<div class="dot"></div><div></div><div></div>' +
                     '<div></div><div></div><div></div>' +
                     '<div></div><div></div><div class="dot"></div>';
  } 
  else if (number === 3) {
    dice.innerHTML = '<div class="dot"></div><div></div><div></div>' +
                     '<div></div><div class="dot"></div><div></div>' +
                     '<div></div><div></div><div class="dot"></div>';
  } 
  else if (number === 4) {
    dice.innerHTML = '<div class="dot"></div><div></div><div class="dot"></div>' +
                     '<div></div><div></div><div></div>' +
                     '<div class="dot"></div><div></div><div class="dot"></div>';
  } 
  else if (number === 5) {
    dice.innerHTML = '<div class="dot"></div><div></div><div class="dot"></div>' +
                     '<div></div><div class="dot"></div><div></div>' +
                     '<div class="dot"></div><div></div><div class="dot"></div>';
  } 
  else {
    dice.innerHTML = '<div class="dot"></div><div></div><div class="dot"></div>' +
                     '<div class="dot"></div><div></div><div class="dot"></div>' +
                     '<div class="dot"></div><div></div><div class="dot"></div>';
  }

  // result text update karna
  document.getElementById("result").innerHTML = "You rolled: " + number;
}
