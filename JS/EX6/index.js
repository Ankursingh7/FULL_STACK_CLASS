const add = (a,b) => {
    return a+b;
}

console.log(add(5,6));

let myArr = [1,2,3,4,5];
console.log(myArr);

//Map
let newArr = myArr.map(n=>n*n);
console.log(newArr);

//Filter
let filteredArr = myArr.filter(n=>n%2==0);
console.log(filteredArr);

//Find
let foundArr = myArr.find(n=> n>3);
console.log(foundArr);