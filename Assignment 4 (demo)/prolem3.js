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



