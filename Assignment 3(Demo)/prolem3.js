/** Problem -03 ( Medicine Planner ) */
var lastDay = 30 ;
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