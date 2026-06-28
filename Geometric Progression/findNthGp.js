// Q2. Find the nth term of GP.
// Input: a=2, r=3, n=4
// Output: 54
function findNth(a,r,n){
  return a* r **(n-1);
}
// without formula
function findN(a,r,n){
  let result = a;
  for(let i=0; i<n-1 ;i++){
    result = result * r;
  }
  return result;
}

const a = 2;
const r = 3;
const n = 4;
console.log(findNth(a, r, n));
console.log(findN(a, r, n));