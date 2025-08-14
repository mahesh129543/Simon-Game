let gameseq  =[];
let userseq=[];
let h2=document.querySelector("h2");
let btns=["red","yellow","blue","green"];

let started=false;
let level=0;

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;
         
        
    }
    levelup();
});
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
        
    }, 500);

    

}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash");
        
    }, 500);
}
function levelup(){
    level++;
    userseq=[];
    h2.innerText=`level ${level}`;
    let randidx=Math.floor(Math.random()*4);
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`);
    // console.log(randidx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);

    btnflash(randbtn);

}
function checkans(idx){
    // let idx=level-1;
    if(userseq[idx]===gameseq[idx]){
    if(userseq.length==gameseq.length)
        levelup();
    }else{
        h2.innerHTML=`Game is over! Your score is<b> ${level}</b> <br> press any key to start`;
        reset();
    }
}
function btnpress(){
    console.log("button press");
    let btn=this;
    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    console.log(userseq);
    checkans(userseq.length-1);

}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress)
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}
