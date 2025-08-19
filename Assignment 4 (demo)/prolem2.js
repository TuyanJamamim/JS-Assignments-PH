function onlyCharacter(str) {
  // You have to write your code here
  if (typeof (str) !== "string") {
    return "Invalid";
  }
  const space = str.replace(/\s/g, "");
  const output = space.toUpperCase();
  return output;
}


