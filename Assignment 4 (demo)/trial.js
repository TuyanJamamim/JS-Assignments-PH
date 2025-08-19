// let str = "   Hello   World   ";
// let result = str.replace(/\s/g, "");
// console.log(result);
// let a = [1, 2, 3];
// let b = [1, 2, 3];



// console.log(a === b); // false (কারণ reference আলাদা)
// console.log(a == b);  // false
// function arraysEqual(arr1, arr2) {
//   if (arr1.length !== arr2.length) return false;
//   for (let i = 0; i < arr1.length; i++) {
//     if (arr1[i] !== arr2[i]) return false;
//   }
//   return true;
// }

// console.log(arraysEqual([1, 2, 3], [1, 2, 3])); // true
// console.log(arraysEqual([1, 2, 3], [3, 2, 1])); // false




// function  isSame(arr1 , arr2 ) {

//           // You have to write your code here
          
//           if (Array.isArray(arr1) === false || Array.isArray(arr2) === false ){
//             return "Invalid";

//           }
//           if( arr1.length !== arr2.length ){
//             return false;
//           }
//           for( let i = 0; i<arr1.length; i++ ){
//                 if ( arr1[i] !== arr2[i] ){
//                     return false;
//                 }
//                 else{
//                     return true;
//                 }
                
//             }
            


// }

// const outputSame = isSame( 

//     [1, 7 , 3] , [1, 8 ,3]





// );
// console.log(outputSame);



const food = 'ros o gol l a';
console.log(Array.isArray(food))