// Q4. Check whether a number belongs to GP.
// Input: GP=3 6 12 24..., Number=48
// Output: Present
function isNumFromGp(gp,num){
  let a = gp[0];
  let r = gp[1]/gp[0];
  let term = a;

  while (term <= num){
    if(term === num){
      return "This number is Belong from this GP"
    }
    term *= r;
  }
  return "This number is not belong from This GP"
}
// with formula 
function isNFromGp(gp,num){
  let a = gp[0];
  let r = gp[1]/gp[0];

  if(num < a) return false;

  const k = Math.log(num/a) / Math.log(r);
  return Number.isInteger(k);
}

const gp = [3,6,12,24]
const num = 47;
console.log(isNumFromGp(gp,num))
console.log(isNFromGp(gp,num))