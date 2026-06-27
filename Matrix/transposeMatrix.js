//  Q1. Find the transpose of a matrix.
// Input:
// 1 2 3
// 4 5 6
// Output:
// 1 4
// 2 5
// 3 6
function trnasposeMatrix(matrix){
  let result =[];

  for (let j = 0; j < matrix[0].length; j++){
      result[j] = []
    for(let i = 0; i<matrix.length; i++){
      result[j][i] = matrix[i][j];
    }
  }
  return result;
}

let matrix = [ [1,2,3],
                [4,5,6] ];

console.log(trnasposeMatrix(matrix));
