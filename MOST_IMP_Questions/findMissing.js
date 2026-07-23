// 7. Find Missing Number in an Array
function findMissing(arr){
  let n = arr.length+1;
  const expectedSum = (n * (n+1))/2;
  const totalSum = arr.reduce((sum,num)=> sum + num ,0 );
  return expectedSum - totalSum
}

let arr =[1,4,2,5];
console.log(findMissing(arr))
