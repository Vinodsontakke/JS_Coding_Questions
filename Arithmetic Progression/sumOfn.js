// Q3. Find the sum of first N terms of AP.
// Input: a=1, d=2, n=5
// Output: 25

function sumOfn(a,d,n){
  // let sum =0;
  // for(let i =0; i<n ;i++){
  //   sum += a + (i*d);
  // }
  // return sum;
  // -------------- OR --------------
  return (n * (2*a + (n-1) * d)/2);
}

const a=2;
const d=3;
const n=5;

console.log(sumOfn(a,d,n));


