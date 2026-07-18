// Q3. Insertion Sort.
// Input: 5 3 8 1 2
// Output: 1 2 3 5 8

function insertionSort(arr){
  for(let i =1; i<arr.length; i++){
    let key =arr[i];
    let j = i-1;

    while(j>=0 && arr[j]>key){
      arr[j+1] = arr[j];
      j--;
    }
    arr[j+1] = key;
  }
  return arr;
}

let arr = [5,3,8,1,2];
console.log(insertionSort(arr));