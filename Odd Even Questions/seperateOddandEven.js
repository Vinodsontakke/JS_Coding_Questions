// Q4. Separate odd and even numbers in an array.
// Input: 1 4 7 2 9 6
// Output: Even: 4 2 6, Odd: 1 7 9

function seperateOddandEven(arr){
  let even =[];
  let odd = [];
  
  for(let num of arr){
    if(num % 2 === 0){
      even.push(num);
    }
    else{
      odd.push(num);
    }
  }
  console.log("Even: "+even.join(" "));
  console.log("Odd: "+odd.join(" "));
}

let arr = [1,4,7,2,9,6];
seperateOddandEven(arr);

