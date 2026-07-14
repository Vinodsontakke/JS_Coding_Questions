// Q3. Reverse only odd-position elements.
// Input: [1,2,3,4,5]
// Output: [5,2,3,4,1]


function reverseOddEle(arr){
  let left =0;
  let right = arr.length-1;
  
  while(left < right){

    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left +=2;
    right -=2;
  }
  console.log("Reversed List is : "+ arr);
}

let arr =[1,2,3,4,5];
reverseOddEle(arr);