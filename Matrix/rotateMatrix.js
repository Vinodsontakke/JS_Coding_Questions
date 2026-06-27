// Q3. Rotate a matrix by 90 degrees clockwise.
// Input:
// 1 2 3
// 4 5 6
// 7 8 9
// Output:
// 7 4 1
// 8 5 2
// 9 6 3
function rotateMatrix(matrix){
  
  let result = [];

  for(let j = 0; j< matrix[0].length ; j++){
    result[j] = [];
    for(let i = 0; i< matrix.length ; i++){
      result[j][i] = matrix [i][j];
    }
  }
 
  for (let i = 0 ; i<matrix.length ; i++){
    result[i].reverse()
  }

  return result;
}

const matrix = [ [1,2,3],
                 [4,5,6],
                 [7,8,9] 
                ];
console.log(rotateMatrix(matrix))