// Q3. Sum of both diagonals.
// Input:
// 1 2 3
// 4 5 6
// 7 8 9
// Output: 25

function sumOfDiagonals(matrix){
  let sum = 0;
  let n = matrix.length;
  for(let i = 0; i<n ; i++){
    for(let j = 0; j<matrix[i].length; j++){
      if( i === j || i+j === n-1){
        sum += matrix[i][j];
      }
    }
  }
  return sum;
}

// by One loop also we solve this problem 

function sumOfDiagonalsM(matrix){
  let sum = 0;
  let n = matrix.length
  for(let i = 0; i<n; i++){
    sum += matrix[i][i];
    sum += matrix[i][n-1-i];
  }

  if( n % 2 !== 0){
    sum -= matrix[Math.floor(n/2)][Math.floor(n/2)];
  }
  return sum;
}

const matrix = [[1,2,3],[4,5,6],[7,8,9]];
console.log(sumOfDiagonals(matrix));
console.log(sumOfDiagonalsM(matrix));

