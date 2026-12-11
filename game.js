/*const input=document.getElementById("number");
var button=document.getElementById("button");
button.addEventListener("onClick",function validate()){

      const sumbitButton=document.getElementById("message");
      const lives=document.getElementById("lives");
      var guessnumber=Math.round(math.random()*100);
      var lives=10;

      const submitButton= document.getElementById("message");
      const live= document.getElementById("lives");
   var lives=10;
   console.log(guessNumber);

    guessNumber < input.value 
    mes.innerHTML = "Your guess is too high...."

    guessNumber > input.value
    mes.innerHTML="Yuor guess is too low..."

    btn1.addEventListener("Click",)     
    if(guessNumber==number){
      window.location.href="./win.html";
    }else if(lives==0){
      window.location.href="./restart.html";
    }else if(guessNumber){
      
      
    }
      
 


  }*/
  const submit = document.getElementById("submit");
const input = document.getElementById("number"); 
const liveDisplay = document.getElementById("lives");
const mes=document.getElementById("message");
var guessNumber=Math.round(Math.random()*100);
var lives=10;
console.log("guess-",guessNumber);

submit.addEventListener("click",function check(){

    if(guessNumber < input.value ){
        mes.innerHTML = "Your guess is too high....";
    }
    else if(guessNumber > input.value){
        mes.innerHTML="Your guess is too low...";
    }
    else if (guessNumber == input.value) {
        window.location.href="./win.html";
    }
    lives--;
    liveDisplay.innerHTML = lives;
    input.value="";

    if(lives <= 0){
        window.location.href="./restart.html";
    }
});





