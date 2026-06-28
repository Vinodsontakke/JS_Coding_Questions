// Q4. Find the missing term in an AP.
// Input: 2 4 6 10 12
// Output: 8

function missingTerm(arr){
  let resultArr = [];
  let a = arr[0]
  let d = Math.min(arr[1] - arr[0], arr[2] - arr[1]);
  let n = arr.length;

  for (let i =0 ; i<n ; i++){
    resultArr.push(a + i*d);
  }

  for(let i =0; i<n; i++){
    if(resultArr[i] !== arr[i]){
      return resultArr[i]
    }
  }
}

function missingT(arr){
  let d = Math.min(arr[1]-arr[0],arr[2]-arr[1]);

  for(let i=0;i<arr.length;i++){
    if(arr[i+1] - arr[i] !== d){
      return arr[i] + d;
    }
  }
}

const arr = [2,4,8,10,12]
console.log(missingTerm(arr));
console.log(missingT(arr));