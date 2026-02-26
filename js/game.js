function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function choose(play) {
  let result = "";

  if (play == 1) {
    result = "Rock";
  } else if (play == 2) {
    result = "Papper";
  } else if (play == 3) {
    result = "Scissors";
  } else {
    result = "Bad choose";
  }
  return result;
}

let player = 0;
let pc = 0;
let victories = 0;
let defeats = 0;

while (victories < 3 && defeats < 3) {
  pc = random(1, 3);
  player = prompt("Choose: 1 for rock, 2 for papper, 3 for scissors");

  alert("PC choose: " + choose(pc));
  alert("You choose: " + choose(player));

  if (player == pc) {
    alert("Tie!");
  } else if (
    (player == 1 && pc == 2) ||
    (player == 2 && pc == 3) ||
    (player == 3 && pc == 1)
  ) {
    alert("You lose!");
    defeats++;
  } else if (player > 3 || player < 1) {
    alert("You lose!");
    defeats++;
  } else {
    alert("You win!");
    victories++;
  }
}

alert("Ganaste: " + victories + " veces. Perdiste: " + defeats + " veces.");
