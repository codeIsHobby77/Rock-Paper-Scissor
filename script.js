const scissors=document.getElementById("scissor")
const papers=document.getElementById("paper")
const rocks=document.getElementById("rock")
const images=document.querySelector('.image')
const myFields=document.querySelector(".your")
const computerField=document.querySelector(".computers")
const finalResult=document.getElementById("score")
let randomNumber=Math.floor(Math.random()*3)+1
let computersHand;
let myHand;
let value;



images.addEventListener("click",function(e){
    which=e.target.id
    if(which=="scissor"){
        value="1";
    }
    else if(which=="paper"){
        value="2";
    }
    else{
        value="3";
    }
    randomNumber=Math.floor(Math.random()*3)+1;
    computersHand=randomNumber+"."+"png"
    myHand=value+"."+"png"

    console.log(computersHand)
    console.log(myHand)
    myFields.innerHTML=`<img src="img/${myHand}">`;
    computerField.innerHTML=`<img src="img/${computersHand}">`;

    if(computersHand=="1.png"&&myHand=="1.png" ||computersHand=="2.png" && myHand=="2.png" ||computersHand=="3.png"&& myHand=="3.png" ){
        finalResult.textContent="IT DRAW"
    }
    else if(computersHand=="1.png" && myHand=="2.png" ||computersHand=="2.png"&& myHand=="3.png" ||computersHand=="3.png"&&myHand=="1.png" ){
        finalResult.textContent="Computer Won"
    }
    else{
        finalResult.textContent="You Won"
    } 
    }
)


