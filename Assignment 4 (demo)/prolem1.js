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




