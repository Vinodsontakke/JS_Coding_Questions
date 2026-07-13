// Q4. Print diagonal elements separately.
// Output:
// Primary: 1 5 9
// Secondary: 3 5 7

function printDiagonals(matrix){
  let primary = []
  let secondary = []

  let n = matrix.length;

  for(let i=0; i<n;i++){
    for(let j=0; j<matrix[i].length;j++){
      if( i=== j){
        primary.push(matrix[i][j])
      }
      if( i+j === n-1 ){
        secondary.push(matrix[i][j])
      }
    }
  }
  console.log("Primary:", primary.join(" "));
  console.log("Secondary:", secondary.join(" "));
}

// this is with one  single loop 

function printDiagonalsM(matrix){
  let primary = []
  let secondary = []

  let n = matrix.length;

  for(let i=0; i<n;i++){
    primary.push(matrix[i][i]);
    secondary.push(matrix[i][n-1-i])
  }
  console.log("This is from second function")
  console.log("Primary:", primary.join(" "));
  console.log("Secondary:", secondary.join(" "));
}


const matrix = [[1,2,3],[4,5,6],[7,8,9]];
printDiagonals(matrix);
// for console.log() then function must return something that why it shown undefined.
console.log(printDiagonalsM(matrix));