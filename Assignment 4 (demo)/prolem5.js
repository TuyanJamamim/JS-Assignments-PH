function  resultReport( marks ) {
    let sum = 0;
    let passCount = 0;
    let failCount = 0;
    
          // You have to write your code here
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




