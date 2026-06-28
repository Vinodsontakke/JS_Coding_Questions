// Q1. Check whether a sequence is a GP.
// Input: 2 4 8 16 32
// Output: GP
function checkGp(arr){
  let diff = arr[1]/arr[0]

  for(let i=0; i<arr.length-1; i++){
    if(arr[i+1]/arr[i] !== diff){
      return "this is not GP"
    }
  }
  return "This is GP"
}

const arr = [2,4,8,16,32]
console.log(checkGp(arr));