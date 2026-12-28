const playername=prompt("enter player name");
const luckynumber=[1,7,17,27,37];
const playNum = Math.floor(Math.random()*38);

console.log("player name:",playername)
console.log("your num is:",playNum);
if(playNum===luckynumber[0]){
  console.log("you win claude subscription");
}
else if(playNum===luckynumber[1]){
  console.log("you win gemini subscription");
}
else if(playNum===luckynumber[2]){
  console.log("you win chatgpt subscription");
}
else if(playNum===luckynumber[3]){
  console.log("you win youtube subscription");
}
else {
  console.log("better luck next time");
}