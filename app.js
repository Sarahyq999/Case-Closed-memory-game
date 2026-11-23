//Constants

const openInstrucationsButtonEl=document.querySelector('#open-instructions')
const instructionsModelEl=document.querySelector('#instructions')
const closeInstruactionsButtonEl=document.querySelector('#close-instructions')
const story = document.querySelector("#story");
const game = document.querySelector("#game");
const startBtn = document.querySelector("#start-btn");
const timeLeftEL=document.querySelector('#timer')
const resultEl=document.querySelector('#result')
const restartBtn=document.querySelector('#restart-btn')
const cardEl=document.querySelector('#game-board')
const isItmatched=document.querySelector('#matched')
const attemptsEl=document.querySelector('#attempts')

let countMatched=0

//result+ strtbtn+restart+card+matched+attempts
//event listeners
if(openInstrucationsButtonEl){
openInstrucationsButtonEl.addEventListener('click', ()=> {
    instructionsModelEl.showModal()
})
closeInstruactionsButtonEl.addEventListener('click',()=>{
instructionsModelEl.close()
})}

let timeLeft=5
let timerId=null
timeLeftEL.textContent=timeLeft

const updateTimer=()=>{
    if(timeLeft!==0)
timeLeft=timeLeft-1
    timeLeftEL.textContent=timeLeft
//        if(timeleft === 0){
//  clearInterval(timerId)
//   timerId=null
//  }
}

if(startBtn){
startBtn.addEventListener("click",()=>{
    story.hidden = true
    game.hidden = false
 timerId=setInterval(updateTimer,1000)
})}


// if(restartBtn){
//     restartBtn.addEventListener("click",()=>{
//         clearInterval(timerId)
//         timerId=null
//         timeLeft=5
    
//         timeLeftEL.textContent=timeLeft
//     })
// }



//Functions

// function resetGame() {
//     clearTimeout(flipBackId);

//     shuffledClues = [...clues, ...clues];
//     shuffledClues.sort(() => Math.random() - 0.5);

//     firstCard = null;
//     firstIndex = -1;
//     checking = false;
//     matchedPairs = 0;
//     attemptsLeft = 12;

//     matchedEl.textContent = matchedPairs;
//     attemptsEl.textContent = attemptsLeft;
//     messageEl.textContent = "Find all the matching clues!";}

    //card flipping 
    // matching logic;if they matched lock or remove both cards 
    //after 6 pairs matched show win message 
      // timer countdown (Done) + i want it to be in red after 90 seconds
      //timer should stop if it reches zero 
      //timer Reset 
    // sound effects
    //Restart and change ...

    // attempts counter canceled update readme
  
