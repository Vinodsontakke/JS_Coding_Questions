// Q2. Check whether a matrix is symmetric.
// Input:
// 1 2 3
// 2 4 5
// 3 5 6
// Output:
// Symmetric Matrix

function symmetricMatrix(matrix){
  
  for (let i = 0 ; i<matrix.length ; i++){
    for(let j = i+1 ; j<matrix.length ; j++){
      if(matrix[i][j] !== matrix[j][i]){
      return "This is not a aymmetric";
      }
    }
  }
  return "This is symmetric.";
}

const matrix = [ 
                [1,2,3],
                [2,5,6],
                [3,6,7]
                ]
console.log(symmetricMatrix(matrix));