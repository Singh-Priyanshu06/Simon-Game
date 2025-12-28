let gameSeq=[];
let userSeq=[];

let btns = ["yellow","red","green","purple"];

let started = false;
let level =0;
let title = document.querySelector("h2");

document.addEventListener("keypress", function (){
  if(started == false){
  console.log("game start");
  started = true;

  levelUp();
  }
});

function btnflash(btn){
 btn.classList.add("flash")
 setTimeout(
    function(){
        btn.classList.remove("flash")
    },250 );
}


function levelUp() {
    userSeq = [];
  level ++;
  title.innerText = `Level ${level}`;

  let randIdx = Math.floor(Math.random() * 3);
  let randColor = btns[randIdx];
  let randbtn = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);
  btnflash(randbtn);//

}

function checkAns(idx) {
    //console.log("curr level :", level);

    if(userSeq[idx] === gameSeq[idx]){
    if (userSeq.length == gameSeq.length){
       setTimeout(levelUp, 1000)
    }
        
    }else{
        title.innerHTML = `Game over! Your score was <b>${level}</b><br> Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
         document.querySelector("body").style.backgroundColor="white";
        }, 150)
        reset();
    }
}



function btnpress(){
    let btn = this;
    btnflash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1)
}

let allbtn = document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnpress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq= [];
    level = 0;
}