
/** Problem -01 ( Divide the Asset ) */
var area = 15;
//write your code here
var asset = area / 2 ;
console.log(asset);


/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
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
var nowDay = 1;
while(nowDay <=lastDay) {

    if (nowDay%3 === 0 )
    {
       console.log(nowDay + " " +"-" +" "+ "medicine" );

    }
    else{
        console.log( nowDay+" " + "-" + " "+ "rest");
    }
    nowDay++;

}


/** Problem 04 - (Delete / Store) */
var fileName= "docs.xpdf";
//write your code here
if( fileName[0] === "#") {
    console.log( "Store" );
}
else if (fileName.includes(".pdf") ) {
    console.log( "Store");
}
else if( fileName.includes(".docs") ) {
    console.log("Store");
}
else
    {
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "mewo" , roll: 96 ,department: "cse" };
//write your code here
var studentName =student["name"];
var studentRoll = student["roll"];
var studentDepartment =student["department"]

console.log(studentName+ studentRoll+ "." + studentDepartment+"@ph.ac.bd" );


/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var startExperience = 1;
while ( startExperience<= experience) {

    startingSalary =startingSalary +(startingSalary*0.05);
    startExperience++;
}
var nowSalary = startingSalary.toFixed(2);
console.log(nowSalary);
