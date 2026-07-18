// Q2. Selection Sort.
// Input: 5 3 8 1 2
// Output: 1 2 3 5 8
function selectionSort(arr){
  for(let i = 0; i< arr.length; i++){
    let minIndex = i;
    for(let j =i+1; j<arr.length;j++){
      if(arr[minIndex] > arr[j]){
        minIndex = j;
      }
    }
    [arr[i],arr[minIndex]] = [arr[minIndex],arr[i]];
  }
  return arr;
}

let arr = [5,3,8,1,2];
console.log(selectionSort(arr));