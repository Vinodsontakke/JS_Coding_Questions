// Q1. Check whether a sequence is an AP.
// Input: 2 4 6 8 10
// Output: AP
function checkAp(arr){

  if(arr.length < 3){
    return "Arry must be gretter that size 2"
  }
  const diff = arr[1]-arr[0];

  for(let i =0;i<arr.length-1;i++){
    if( arr[i+1]-arr[i] !== diff){
      return "This is not AP";
    }
  }
  return "This is Ap"
}

const arr = [2,4,6,8]
console.log(checkAp(arr));