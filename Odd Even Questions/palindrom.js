// check with predefind methods for string

const isPalindrom = (num) =>{
  let str = String(num);
  return str === str.split('').reverse().join('');
}

// without predefined functions for string
function palindrom(str){
  let left = 0;
  let right = str.length-1;

  while(left < right){
    if(str[left] !== str[right]){
      return false;
    }
    left++;
    right--;
  }
  return true;
}

// this fun for number data
function numisPalindrom(num){
  let original = num;
  let reverse = 0;

  while(num > 0){
    let number = num % 10;                // to find last digit in number
    reverse = (reverse * 10) + number;   //add last digit in reverse
    num = Math.floor(num/10);             // to cut last digit from org number.
  }
  return original === reverse;
}
console.log(isPalindrom(122));
console.log(palindrom("madam"))
console.log(numisPalindrom(121))