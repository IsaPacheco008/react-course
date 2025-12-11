const myArray : number[] = [1,2,3,4,5,6];
console.log(myArray);

const myArray2 = [... myArray]
myArray2.push(7);
console.log({myArray,myArray2});
