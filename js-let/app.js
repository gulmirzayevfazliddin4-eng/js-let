function myfunction() {
  var x = 1;
  let y = 2;
  const z = 3;
}
//x can NOT be used here
//y can NOT be used here
//z can NOT be used here

{
  var x = 2;
}
// x CAN be used here

let x = "John Doe";

let x = 0;

var x = "John Doe";

var x = 0;

let x = 10;
// Here x is 10

{
let x = 2;
// Here x is 2
}

// Here x is 10