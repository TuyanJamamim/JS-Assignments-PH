/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var currentExperience = 1;
while ( currentExperience <= experience ) {

    startingSalary += startingSalary * 0.05;
    currentExperience++;
}
var currentSalary = startingSalary.toFixed(2);
console.log(currentSalary);
