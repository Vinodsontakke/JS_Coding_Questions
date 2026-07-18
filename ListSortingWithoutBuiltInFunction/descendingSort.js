// Q4. Sort in descending order.
// Input: 5 1 8 3 2
// Output: 8 5 3 2 1

function descendingSort(arr){
  for(let i=0; i<arr.length; i++){
    for(let j =0 ; j<arr.length - i -1 ; j++){
      if(arr[j] < arr[j+1]){
        let temp = arr[j];
        arr[j] = arr[j+1];
        arr[j+1] = temp;
      }
    }
  }
  return arr;
}

let arr= [5,1,8,3,2];
console.log(descendingSort(arr));