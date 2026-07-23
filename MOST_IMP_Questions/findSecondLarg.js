// 4. Find Second Largest Number in an Array
function secondLarge(arr){
  let max = -Infinity;
  let secondMax = -Infinity;

  for(const num of arr){
    if(num > max ){
      secondMax  = max;
      max = num;
    }
    else if (num > secondMax && num < max) {
      secondMax = num;
    }
  }
  return secondMax;
}

const arr = [ 1,3,72,2,7,22]
console.log(secondLarge(arr));