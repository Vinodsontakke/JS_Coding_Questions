//  Q1. Reverse a list using a loop.
// Input: [1,2,3,4,5]
// Output: [5,4,3,2,1]


function reverseList(arr){
  let reverseArr = [];
  for(let i = arr.length-1; i>=0; i--){
    reverseArr.push(arr[i]);
  }
  return reverseArr;
}
// Q2. Reverse a list using two pointers.
// this function with space complexity of O(1)
function reverseListSec(arr){
  let left = 0;
  let right = arr.length-1;

  while(left < right){
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  return arr;
}
let arr = [1,2,3,4,5];
console.log(reverseList(arr));
console.log(reverseListSec(arr));