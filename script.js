
let timeLeft = 30 * 24 * 60 * 60 * 1000;

const timer = setInterval(function(){

  timeLeft -= 1000; 

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

  if(timeLeft <= 0){
    clearInterval(timer);
    document.querySelector(".countdown").innerHTML = "TIME'S UP!";
  }

}, 1000);