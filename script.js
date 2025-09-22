function sort(a, b, c) {
  alert("hi");

  const num1 = parseInt(document.getElementById("num1")).value;
  const num2 = parseInt(document.getElementById("num2")).value;
  const num3 = parseInt(document.getElementById("num3")).value;
  let number = [[a], [b], [c]];

  if (ascending(true)) {
    result = number.sort;
  } else {
    result = number.reverse;
  }

  console.log(result);

  document.getElementById("out").innerHTML = result;
}

function clear(a, b, c) {
  document.getElementById("num1").value = " ";
  document.getElementById("num2").value = " ";
  document.getElementById("num3").value = " ";
}
// function sort(a,b,c){
//          if(descending(true)){
//               result = number.reverse
//          }else {
//              result=number.sort
//          }
//          console.log(result);
//          document.getElementById("out").innerHTML = result;
// };
