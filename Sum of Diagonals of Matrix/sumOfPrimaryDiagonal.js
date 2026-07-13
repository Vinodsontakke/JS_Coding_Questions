// Q1. Sum of primary diagonal.
// Input:
// 1 2 3
// 4 5 6
// 7 8 9
// Output: 15

function sumOfPrimaryDiagonal(matrix){
  let sum = 0;
  for(let i = 0; i< matrix.length; i++){
    for(let j = 0; j< matrix[i].length; j++){
      if(i === j){
        sum += matrix[i][j];
      }
    }
  }
  return sum;
}

// by other Login we can solve this also 
// we khow that the sum of index like [0,0],[1,1] & [2,2] so basically we can calculathi this value like this also

function sumOfPrimaryDiagonalM(matrix){
  let sum = 0;
  for(let i =0 ; i<matrix.length; i++){
    sum += matrix[i][i];
  }
  return sum;
}

const matrix = [[1,2,3],[4,5,6],[7,8,9]];
console.log(sumOfPrimaryDiagonal(matrix));
console.log(sumOfPrimaryDiagonalM(matrix));