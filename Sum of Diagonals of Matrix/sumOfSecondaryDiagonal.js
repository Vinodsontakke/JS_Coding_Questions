// Q2. Sum of secondary diagonal.
// Input:
// 1 2 3
// 4 5 6
// 7 8 9
// Output: 15

function sumOfSecondaryDiagonal(matrix){
  let sum = 0;
  for(let i = 0; i< matrix.length; i++){
    for (let j = 0; j < matrix[i].length; j++){
      if( i + j === matrix.length -1){
        sum += matrix[i][j];
      }
    }
  }
  return sum;
}

// other logic is this we know secondar diagonal index is [0,2],[1,1] & [2,0] so we can see this i = 0 then j = (matrix.length -1) - i , i = 1 then j = (matrix.length -1) - i so on so by single loop we can also calculate this values

function sumofSecondaryDiagonalM(matrix){
  let sum = 0;
  let n = matrix.length;
  for(let i = 0 ; i<n ; i++){
    sum += matrix[i][n-1-i];
  }
  return sum;
}

const matrix = [[1,2,3],[4,5,6],[7,8,9]];
console.log(sumOfSecondaryDiagonal(matrix));
console.log(sumofSecondaryDiagonalM(matrix));
