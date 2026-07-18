//  Q1. Bubble Sort.
// Input: 5 3 8 1 2
// Output: 1 2 3 5 8
function bubbleSort(arr){
    for(let i =0; i<arr.length; i++){
      let swapped = false;
      for(let j =0; j<arr.length-i-1; j++){
        if(arr[j]> arr[j+1]){
          let temp = arr[j];
          arr[j] = arr[j+1];
          arr[j+1] = temp;
          // ----------------- OR for swaping -------------
        // [arr[j],arr[j+1]] = [arr[j+1],arr[j]];
          swapped = true;
        }
      }
      if(!swapped){
        break;
      }
    }
    return arr;
}

let arr = [5,3,8,1,2];
console.log(bubbleSort(arr));