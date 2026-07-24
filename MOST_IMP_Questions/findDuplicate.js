// Find Duplicate in Array
function findDuplicate(arr){
  let map = new Map;
  for(let i=0;i<arr.length;i++){
    if(map.has(arr[i])){
      return arr[i]
    }else{
      map.set(arr[i], true)
    }
  }
}

let arr = [1,4,5,2,8,22,8,5,7]
console.log(findDuplicate(arr));