// 10. Implement FizzBuzz
const fizzBuzz = (n) =>{
  
  for(let i=1;i<n;i++){
    if(i%3 === 0){
      console.log("Fizz");
    }else if(i%5 === 0){
      console.log("Buzz")
    }else if(i% 3 === 0 & i% 5 === 5){
      console.log("FizzBuzz")
    }else{
      console.log(i)
    }
  }

}

let n = 20
console.log(fizzBuzz(n))
