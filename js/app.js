let msg1 = document.querySelector(".msg1");
let msg2 = document.querySelector(".msg2");
let msg3 = document.querySelector(".msg3");
let div = document.getElementById("game-div");
let chance = 10;
let guessed_num = [];
let answer = Math.floor(Math.random() * 50) + 1;
console.log(answer);

msg2.textContent = "Number of chance to guess : " + chance;

function play() {
  let guess_num = Number(document.getElementById("guess_num").value);
  // number check between 1 to 50
  if (guess_num < 1 || guess_num > 50) {
    alert("Please enter number between 1 and 50");
  } else {
    // answer high / low / equal start
    if (guess_num > answer) {
      // change border color
      div.classList.add("wrong");
      // change text in <p></p> Element
      msg1.textContent = "Your number is too hight";
      // number of chance to guess
      chance--;
      // change text in <p></p> Element
      msg2.textContent = "Number of chance to guess : " + chance;
      // guessed numbers
      guessed_num.push(guess_num);
      // show user to decrease in number of chance --> change text in <p></p> Element
      msg3.textContent = "Guessed number are : " + guessed_num;
      // To free in input field
      document.getElementById("guess_num").value = "";
    } else if (guess_num === answer) {
      // change border color
      div.classList.add("true");
      // change text in <p></p> Element
      msg1.textContent = "Congratulations! You win this game!!";
    } else {
      // change border color
      div.classList.add("wrong");
      // change text in <p></p> Element
      msg1.textContent = "Your number is too low";
      // number of chance to guess
      chance--;
      // change text in <p></p> Element
      msg2.textContent = "Number of chance to guess : " + chance;
      // guessed numbers
      guessed_num.push(guess_num);
      // show user to decrease in number of chance --> change text in <p></p> Element
      msg3.textContent = "Guessed number are : " + guessed_num;
      // To free in input field
      document.getElementById("guess_num").value = "";
    }
    // answer high / low / equal end

    // chance check start
    if (chance <= 0) {
      document.querySelector(".btn-guess").disabled = true;
      alert("Your chance is empty. Plz Restart the game.");
      restart();
    }
    // chance check end
  }
}

function restart() {
  let answer = Math.floor(Math.random() * 50) + 1;
  console.log(answer);
  document.querySelector(".btn-guess").disabled = false;
  document.getElementById("guess_num").value = "";
  div.classList.remove("wrong");
  div.classList.remove("true");
  msg1.textContent = "Your game succefully restart!!!";
  chance = 10;
  msg2.textContent = "Number of chance to guess : " + chance;
  guessed_num = [];
  msg3.textContent = "Guessed number are : " + guessed_num;
}
