// When we click a button
// 1. Computer randomly selects a move.
// 2. Compare the moves to get the result.
// Display the result in a popup




let rock = document.querySelector('.rock')
let paper = document.querySelector('.paper')
let scissors = document.querySelector('.scissors')


rock.addEventListener('click',()=> compare('rock'))
paper.addEventListener('click',()=> compare('paper'))
scissors.addEventListener('click',()=> compare('scissors'))

function compare(playerMove){
  let computerMove;
  const randomNumber = Math.random()
  if(randomNumber>=0 && randomNumber<0.33){
      computerMove = 'rock'
  }else if(randomNumber>=0.33 && randomNumber<0.66){
     computerMove = 'paper'
  }else{
    computerMove = 'scissors'
  }
  console.log(computerMove)

  if(playerMove === computerMove){
    document.querySelector('h5').innerText = `Computer picked: ${computerMove}, you picked: ${playerMove}. You tied`
  }else if ((playerMove==='rock' && computerMove==='scissors') || (playerMove==='paper' && computerMove==='rock') || (playerMove==='scissors' && computerMove==='paper')){
    document.querySelector('h5').innerText = `Computer picked: ${computerMove}, you picked: ${playerMove}. You won`
  }else{
    document.querySelector('h5').innerText = `Computer picked: ${computerMove}, you picked: ${playerMove}. You lose`
  }
  
  
}
