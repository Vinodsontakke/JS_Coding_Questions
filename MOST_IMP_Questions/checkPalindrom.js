// 2. Check Palindrome
function checkPalindrom(str) {
  let reverse = str.split('').reverse().join('');
  if (str === reverse) {
    return "It's palindrom"
  }
  return "It's Not a palindrom"

}
// ES6
function reverseStr(str) {
  const reverse = str => [...str].reverse().join('');
  return str === reverse(str);
}



let str = "mom"
console.log(checkPalindrom(str));
console.log(reverseStr(str));