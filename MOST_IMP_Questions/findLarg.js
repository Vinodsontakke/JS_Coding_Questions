// 3. Find Largest Number in an Array
function findLarg(arr){
  let max = arr[0];
  for(const num of arr){
    if(num > max){
      max = num;
    }

  }
  return max;
}

let num = [1,4,6,120,8,9,110,130];
console.log(findLarg(num))