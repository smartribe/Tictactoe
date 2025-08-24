//Function to append values to display
function appendValue(valuePassed) {
  document.getElementById("display").value += valuePassed;
}
//Function to clear display
function clearDisplay() {
  document.getElementById("display").value = "";
}
//Function to Calculate and display results
function CalculateResults() {
  try {
    let results = eval(document.getElementById("display").value);
    document.getElementById("display").value = results;
  } catch (error) {
    document.getElementById("display").value = "Error";
  }
}
