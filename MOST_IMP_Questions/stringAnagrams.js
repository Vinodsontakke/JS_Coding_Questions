// Check Whether Two Strings Are Anagrams
const checkAnagram = (str1,str2)=>{
  if(str1.length !== str2.length){
    return false
  }
  let str1Count= str1.split('').sort().join('')
  let str2Count= str2.split('').sort().join('')

  return (str1Count === str2Count)
}
// function wit Map Method
const checkAnagrams = (str1,str2) =>{
  
  if(str1.length !== str2.length){
    return false
  }

  let map1 = new Map();
  let map2 = new Map();
  
  for(let char of str1){
    if(map1.has(char)){
      map1.set(char,map1.get(char)+1)
    }else{
      map1.set(char,1)
    }
  }
  
  for(let char of str2){
    if(map2.has(char)){
      map2.set(char,map2.get(char)+1)
    }else{
      map2.set(char,1)
    }
  }

  if(map1.length !== map2.length){
    return false
  }

  for (let [key,value] of map1){
    if( !map2.has(key) || map2.get(key)!==value){
      return false
    }
    return true
  }
  
  

}
let str1 = "silent";
let str2 = "listen";

console.log(checkAnagrams(str1,str2))
console.log(checkAnagram(str1,str2))
