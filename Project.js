function sortNumbers() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let num3 = parseFloat(document.getElementById("num3").value);
  let num4 = parseFloat(document.getElementById("num4").value);

  let result = document.getElementById("result");

  // FOR NUMBER NOT VARIABLE OR LETTER :D
  if (isNaN(num1) || isNaN(num2) || isNaN(num3) || isNaN(num4)) {
    result.textContent = "⚠️ Please enter all 4 numbers";
    return;
  }

  // Array Number :"D"
  let numbers = [num1, num2, num3, num4];

  //SOrting THem (AScending) USING my FAVORITE TERNARY :D
  numbers.sort(function(a, b) {
    return a > b ? 1 : -1;
  });

  // OFC THE RESULT
  result.textContent = "Sorted: " + numbers.join(", ");
}
