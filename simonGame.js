let gameSeq = [];
let userSeq = [];
let h2 = document.querySelector("h2");
let btns = ["btn-red","btn-yellow","btn-blue","btn-green"];
let started = false;

let level = 0;

document.addEventListener("keypress", function () {
    if(started == false){
        console.log("Game is started");
        started = true;

        levelUp();
    }
});

function Flash(btn){
    btn.classList.add("btnFlash");
    setTimeout(function (){
        btn.classList.remove("btnFlash");
    },300);
};

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*4); 
    let randColor = btns[randIdx];
    let flashColor = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    Flash(flashColor);
};
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout( function(){
        btn.classList.remove("userFlash")
    },300);
}
function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML = `Game Over!Your score was <b>${level}<br> Please press any key to restart the game`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 300);
        let highScore = document.querySelector(".highScore");
        highScore.innerText = `High Score: ${level}`;
        reset();
    }
}
function btnPress(){
    let btn = this;
    userFlash(btn);

    let userColor =  btn.getAttribute("id");
    userSeq.push(userColor);
    
    let idx = userSeq.length-1;
    checkAns(idx);
}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
// function score(){
//     let highScore = document.querySelector(".highScore");
//     highScore.innerText = `High Score: ${level}`;
// }