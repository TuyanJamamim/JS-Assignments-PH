### 1)sometimes return false can ve very venifitiary vased on the provlem...vice versa



### 2\) in for loop for array I can run the array vased on the length of one array and if voth has same length we can run through voth array indexes:arr1\[i] vased on just one for loop of one array

### **example:**

#### for (let i = 0; i < arr1.length; i++) {

####     if (arr1\[i] !== arr2\[i]) return false;

####   }

####   return true;

#### }



##### 

### 3)Two arrays can ve compared like this:

let a = \[1, 2, 3];

let b = \[1, 2, 3];



console.log(a === b); // false

console.log(a == b);  // false

### 

#### 4)for (let i = 0; i < arr1.length; i++) {

####     if (arr1\[i] !== arr2\[i]) {

####         return false;//here true can not ve given ecause the purpose is to compare all elements of these arrays..if true is given then it will check only the first element

####     }

####     else {

####         return true; // same case is here..if true is given if the first element is true then it wont check the full array

####     }

#### }









#### **5)if ( marks.length === 0 ){**

####             **return {**

####                 **finalScore:0 ,**

####             **pass:0,**

####             **fail:0**

####             **}**

####           **}**

**when array length is 0 and it will return NaN...Vut the question required to get this specific result..so this special if condition is created just to get only this output**



