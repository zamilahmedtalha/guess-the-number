
let promptwala = Math.floor(Math.random() * 10) + 1;
let attempt = 0;
let guess = 0;

while (guess !== promptwala) {
  guess = Number(prompt("Guess number between 1 and 10"));
  attempt = attempts + 1;

  if (guess === promptwala) {
    alert("good  Attempt: " + attempt);
  }
  else if (guess > promptwala) {
    alert("Too high! Try again");
  }
  else {
    alert("bahut kam hai,  Try again");
  }
}