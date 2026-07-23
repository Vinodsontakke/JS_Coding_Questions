// 6. Count Frequency of Characters in a String
// By normal function 
function countChar(demo){
  let frequency ={}
  for(const char of demo){
    if(frequency[char]){
      frequency[char]++;
    }else{
      frequency[char] = 1;
    }
  }
  return frequency;
}

// by map
function count(demo){
  const map = new Map()

  for(const char of demo){
    if (map.has(char)) {
      map.set(char,map.get(char) + 1);
    } else {
      map.set(char,1);
    }
  }
  return map;
}
let demo = "banana";
console.log(countChar(demo));
console.log(count(demo));