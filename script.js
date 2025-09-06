

//Building the logic of the Game
//Maintaining the even and odd 
//even hits are for player -> A
//Odd hits are for player -> B
let gameEnd = false;
let startGame = function(gameEnd) {
let evenOrOdd = 0; //Starting with giving the chance to player -> A

let board = [[0,0,0],[0,0,0],[0,0,0]];
 

function checkBoard(board) {
  // Check rows
  for (let i = 0; i < 3; i++) {
    if (board[i][0] + board[i][1] + board[i][2] === 3) return true;
  }

  // Check columns
  for (let j = 0; j < 3; j++) {
    if (board[0][j] + board[1][j] + board[2][j] === 3) return true;
  }

  // Check diagonals
  if (board[0][0] + board[1][1] + board[2][2] === 3) return true;
  if (board[0][2] + board[1][1] + board[2][0] === 3) return true;
  
    for (let i = 0; i < 3; i++) {
    if (board[i][0] + board[i][1] + board[i][2] === -3) return true;
  }

  // Check columns
  for (let j = 0; j < 3; j++) {
    if (board[0][j] + board[1][j] + board[2][j] === -3) return true;
  }

  // Check diagonals
  if (board[0][0] + board[1][1] + board[2][2] === -3) return true;
  if (board[0][2] + board[1][1] + board[2][0] === -3) return true;

  return false;
}

let arrOfClassNames = [".i00",".i01",".i02",".i10",".i11",".i12",".i20",".i21",".i22"];


let BoxArray = [];
let i = 0;
for(let str of arrOfClassNames){ 
  

  BoxArray.push(document.querySelector(str));
  BoxArray[i].onclick = () => {
  
  if(evenOrOdd%2 === 0){
    document.querySelector(str).innerText = "X";
    board[+str[2]][+str[3]] = -1; 
    let booli = checkBoard(board);
    evenOrOdd = 1;
    if(booli) {alert("Player 1 Wins"); return;}
  
  }
    
  else {
    document.querySelector(str).innerText = "O"; 
    evenOrOdd = 0;
    board[+str[2]][+str[3]] = 1;
    let booli = checkBoard(board);
    if(booli) { alert("Player 2 Wins"); return;}
  }
  
}
 
 i++;
}
  return;
}

let ClickToRestart = document.querySelector(".myBtn");

ClickToRestart.addEventListener("click", () => {
  let bgColor = document.querySelector(".myBody");
  bgColor.style.backgroundColor = "black";
  startGame(true); } )

  
  