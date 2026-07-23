// 1.. Reverse a String
function reverseString(contain){
  return contain.split('').reverse().join('')
}

// without any predefind method
function reverseStr(str){
  let reversed =''

  for(let i = str.length - 1; i>=0; i--){
    reversed += str[i];
  }
  return reversed;
}
// ES6 one line function with spread operator
const revStr = str => [...str].reverse().join('');

let contain = "vinod";
console.log(reverseString(contain))
console.log(reverseStr(contain))
console.log(revStr(contain));