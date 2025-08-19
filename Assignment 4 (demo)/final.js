/* Problem 1 */
function totalFine(fare) {
  // You have to write your code here

  if (fare <= 0 || typeof (fare) !== "number") {
    return "Invalid";
  }
  const surCharge = fare * (20 / 100);
  const serviceCharge = 30;
  const fine = fare + surCharge + serviceCharge;
  return fine;

}



/* Problem 2  */
function onlyCharacter(str) {
  // You have to write your code here

  if (typeof (str) !== "string") {
    return "Invalid";
  }
  const space = str.replace(/\s/g, "");
  const output = space.toUpperCase();
  return output;
}



/* Problem 3 */
function  bestTeam( player1, player2 ) {
          // You have to write your code here
          
          if( typeof player1 !== "object" || typeof player2 !== "object" ){
            return "Invalid";
          }
          const player1sum = player1.foul + player1.cardR + player1.cardY;

          const player2sum = player2.foul + player2.cardR + player2.cardY;
       
         if ( player1sum < player2sum ){
            return player1.name;

        }
        else if ( player2sum < player1sum ){
            return player2.name;

        }
        else if ( player2sum === player1sum ){
            return "Tie";

        }


}



/*Problem 4 */
function  isSame(arr1 , arr2 ) {

          // You have to write your code here
          
          if (Array.isArray(arr1) === false || Array.isArray(arr2) === false ){
            return "Invalid";

          }
          if( arr1.length !== arr2.length ){
            return false;
          }
          for( let i = 0; i<arr1.length; i++ ){
                if ( arr1[i] !== arr2[i] ){
                    return false;
                }
                
            }
            return true;


}



/* Problem 5 */
function  resultReport( marks ) {

    // You have to write your code here

    let sum = 0;
    let passCount = 0;
    let failCount = 0;
          if ( Array.isArray(marks) === false){
            return "Invalid";
          }
          if ( marks.length === 0 ){
            return {
                finalScore:0 ,
            pass:0,
            fail:0
            }
          }

          for( let i =0; i<marks.length; i++){
            sum = marks[i]+sum;
            if ( marks[i] > 40 ){

                passCount = passCount + 1;
            }
            else if ( marks[i] < 40 ){
                failCount = failCount + 1;
            }

          }
          const avg = Math.round (sum / (marks.length));

          const finalReport = {
            finalScore:avg,
            pass:passCount,
            fail:failCount
          }
          return finalReport;


}










