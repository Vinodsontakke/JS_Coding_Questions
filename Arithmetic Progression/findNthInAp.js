// Q2. Find the nth term of an AP.
// Input: a=2, d=3, n=5
// Output: 14
function findNthTerm(a,d,n){
  // let term = 0;
  // term = a + (d*(n-1));
  // return term;

  //-----------------  OR ---------------------
  return a + (d *(n-1));
}

const a=2;
const d=3;
const n=5;

console.log(findNthTerm(a,d,n));



