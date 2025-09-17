function calculateBMI() {
  // values from inputs
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;
  const resultDiv = document.getElementById("result");

  // Convert to number
  let weightNum = Number(weight);
  let heightNum = Number(height);

  // validation
  if (isNaN(weightNum) || isNaN(heightNum) || weightNum <= 0 || heightNum <= 0) {
    resultDiv.innerHTML = "⚠️ Please enter valid numbers!";
    resultDiv.style.color = "red";
    return;
  }

  // BMI (assumes height in meters)
  const bmi = weightNum / (heightNum * heightNum);

  // Condition checks
  let category = "";
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 24.9) {
    category = "Normal Weight";
  } else if (bmi < 29.9) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  // Display
  resultDiv.innerHTML = `✅ Your BMI is <strong>${bmi.toFixed(2)}</strong> (${category})`;
  resultDiv.style.color = "green";
}
