// 5. Remove Duplicates from an Array
function removeDuplicate(arr){
  return [...new Set(arr)]
}
// by making other container to store array
function removeDupli(arr){
  let result =[];
  for(let i=0;i<arr.length;i++){
    if(!result.includes(arr[i])){
      result.push(arr[i]);
    }
  }
  return result
}

// BY filter() IMP
function removeByfilter(arr){
  return arr.filter((item,index) => arr.indexOf(item) === index)
}

let arr = [1,2,5,2,3,5,2];
console.log(removeDuplicate(arr));
console.log(removeDupli(arr));
console.log(removeByfilter(arr));