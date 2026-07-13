// Q1. Check whether a number is odd or even.
function checkOddEven(num){
  if(num %2 === 0){
    console.log("Even")
  }
  else{
      console.log("Odd")
  }
}

function checkEandO(num){
  return num % 2 === 0 ? "Even" : "Odd";
}

let num = 11;
checkOddEven(num)
console.log(checkEandO(num))