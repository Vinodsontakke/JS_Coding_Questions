// Q5. Find second largest element without sorting.
// Input: 4 8 2 10 6
// Output: 8
function secondLargest(arr){
  let largest = -Infinity
  let secondLarg = -Infinity

  for(const x of arr){
    if(x > largest){
      secondLarg = largest;
      largest = x;
    }
    else if(x > secondLarg  && x != largest){
      secondLarg = x;
    }
  }
return secondLarg;
}

let arr = [4,8,2,10,6]
console.log(secondLargest(arr));

