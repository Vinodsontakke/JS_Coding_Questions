// Q3. Find the sum of first N terms of GP.
// Input: a=2, r=2, n=4
// Output: 30
function sumOfGp(a,r,n){
  let sum = 0;
  let term = a;
  for(let i = 0 ; i<n ;i++){
    sum += term;
    term *= r;
  }
  return sum;
}
// with formula
function sumOfNGp(a,r,n){
  return a * ( (r**n)-1) / ( r-1 );
}
const a = 2;
const r = 3;
const n = 4;
console.log(sumOfNGp(a, r, n));
console.log(sumOfGp(a, r, n));

