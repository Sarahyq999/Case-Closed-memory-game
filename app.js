const story = document.querySelector("#story");
const game = document.querySelector("#game");
const startBtn = document.querySelector("#start-btn");
const timeLeftEL=document.querySelector('#timer')

startBtn.addEventListener("click", function() {
    story.hidden = true;
    game.hidden = false;
});

let timeLeft=120
let timerId=null
timeLeftEL.textContent=timeLeft

constupdateTimer=()=>{
    timeLeft=timeLeft-1
    timeLeftEL.textContent=timeLeft
}
