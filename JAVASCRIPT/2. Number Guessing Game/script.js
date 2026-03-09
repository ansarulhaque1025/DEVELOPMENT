
let result=document.getElementById("result");
let systemGuess=Math.floor(Math.random()*10)+1;

function checkGuess(){
    let input=document.getElementById("guessInput");
    let userGuess=Number(input.value);
    if(systemGuess == userGuess){
    result.innerHTML=`CONGRATS!, Your Guess is correct! <br> System : ${systemGuess} <br> User : ${userGuess}`;
    systemGuess=Math.floor(Math.random()*10)+1;
    input.value="";
    }
    else if(userGuess > systemGuess){
    result.innerHTML=`ALAS!, Your Guess is Greater than Actual No.`;
    input.value="";
    }
    else{
    result.innerHTML=`ALAS!, Your Guess is Less than Actual No.`;
    input.value="";
}
}