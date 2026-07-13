// Q3. Print all even numbers in a range.
// Input: 1 to 20
// Output: 2 4 6 8 10 12 14 16 18 20

function printEvenInRange(start, end){
  let even = [];
  for(let i=1; i<= end; i++){
    if(i%2 === 0){
      even.push(i);
      console.log(i);
    }
  }
  console.log(even.join(" "));
}
let start = 1;
let end = 20;
printEvenInRange(start, end);