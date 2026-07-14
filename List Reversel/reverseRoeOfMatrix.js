// Q4. Reverse each row of a matrix.
// Input:
// 1 2 3
// 4 5 6

function reverseRowOfMatrix(matrix){
  let reverseMatrix = [];
  for(let i = 0; i<matrix.length; i++){
    reverseMatrix[i]=[];
    for(let j = matrix[i].length-1; j>=0; j--){
      reverseMatrix[i].push(matrix[i][j]);
    }
  }
  return reverseMatrix;
}

//this function with time complexity of O(m*n) & space complexity of O(1) 
function reverseRow(matrix){

  for (let row = 0; row < matrix.length; row++){
    let left =0;
    let right = matrix[row].length-1;

    while(left < right){
      let temp = matrix[row][left];
      matrix[row][left] = matrix[row][right];
      matrix[row][right] = temp;

      left++;
      right--;
    }
  }
  return matrix;
}
// this function with space and timecomplexity of O(m*n)
function printReverseRow(matrix){
  let result = [];
  for (let row = 0; row < matrix.length; row++){
    let temp = [];
    for (let col = matrix[0].length-1; col>= 0; col--){
        temp.push(matrix[row][col]);
    }
    result.push(temp);
  }
  return result;
}

let matrix = [ [1,2,3], [4,5,6]];
console.log(reverseRowOfMatrix(matrix));
console.log(reverseRow(matrix));
console.log(printReverseRow(matrix));
