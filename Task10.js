
let arrayOfNumbers = [1,2,3,-5,-6,-9];

let filtered = arrayOfNumbers.filter( function filtering(value){
    return value =-5;
});

console.log(filtered.length);
