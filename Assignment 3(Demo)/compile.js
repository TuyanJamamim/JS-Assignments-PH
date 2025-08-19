/** Problem -01 ( Divide the Asset ) */
var area = 15;
//write your code here

var asset = area / 2 ;
console.log(asset);


/** Problem -02 ( Cycle or Laptop ) */
var money = 25000;
//write your code here

if (money >= 25000) {
    console.log('Laptop');
}
else if (money >= 10000) {
    console.log('Cycle')
}
else{
    console.log('Chocolate');
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here

var currentDay = 1;
while(currentDay <=lastDay) {

    if ( currentDay % 3 === 0 )
    {
       console.log(currentDay + " " + "-" + " "+ "medicine");

    }
    else{
        console.log(currentDay + " " + "-" + " "+ "rest");
    }
    currentDay +=1;

}


/** Problem 04 - (Delete / Store) */
var fileName= "docs.txt";
//write your code here

if ( fileName[0] === "#" ) {
    console.log( "Store" );
}

else if ( fileName.includes(".pdf") ) {
    console.log( "Store");
}
else if ( fileName.includes(".docs") ) {
    console.log( "Store");
}
else {
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99 ,department: "eee" };
//write your code here

var studentName = student["name"];
var studentRoll = student["roll"];
var studentDepartment = student["department"];

console.log(studentName + studentRoll + "." + studentDepartment + "@ph.ac.bd" );



/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here

var currentExperience = 1;
while ( currentExperience <= experience ) {

    startingSalary += startingSalary * 0.05;
    currentExperience++;
}
var currentSalary = startingSalary.toFixed(2);
console.log(currentSalary);
