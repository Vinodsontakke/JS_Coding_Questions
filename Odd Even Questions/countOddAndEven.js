// Q2. Count odd and even numbers in an array.
// Input: 1 2 3 4 5 6
// Output: Odd=3, Even=3

function countOandE(arr){
  let odd = 0;
  let even = 0;


// we can also use her 
//  for(num of arr){}
  for(let i = 0 ; i<arr.length; i++){
    if(arr[i] % 2 === 0){
      even++;
    }
    else{
      odd++;
    }
  }
  console.log("Even:"+ even + " Odd: " +  odd);
  // return {even , odd} ----> if console.log(countOandE(arr))
}

let arr = [1,2,3,4,5,6,7];
countOandE(arr)