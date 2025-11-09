// ===== RG Fitness App Logic =====

// Switch calculator view
function switchCalc() {
  const selected = document.getElementById("calcSelect").value;
  document.querySelectorAll(".calc").forEach(div => {
    div.style.display = div.id === selected ? "block" : "none";
  });
}

// BMI
function calcBMI() {
  const h = parseFloat(document.getElementById("bmiHeight").value) / 100;
  const w = parseFloat(document.getElementById("bmiWeight").value);
  if (!h || !w) return alert("Enter valid height and weight");
  const bmi = w / (h * h);
  let status = "";
  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 24.9) status = "Normal";
  else if (bmi < 29.9) status = "Overweight";
  else status = "Obese";
  document.getElementById("bmiResult").innerHTML = `Your BMI is <b>${bmi.toFixed(1)}</b> (${status})`;
}

// BMR
function calcBMR() {
  const sex = document.getElementById("bmrSex").value;
  const age = parseFloat(document.getElementById("bmrAge").value);
  const h = parseFloat(document.getElementById("bmrHeight").value);
  const w = parseFloat(document.getElementById("bmrWeight").value);
  if (!age || !h || !w) return alert("Enter all fields");

  const bmr =
    sex === "male"
      ? 88.36 + 13.4 * w + 4.8 * h - 5.7 * age
      : 447.6 + 9.2 * w + 3.1 * h - 4.3 * age;

  document.getElementById("bmrResult").innerHTML = `Your BMR is <b>${bmr.toFixed(0)}</b> kcal/day`;
}

// Body Fat
function toggleHipField() {
  const sex = document.getElementById("bfSex").value;
  const hip = document.getElementById("bfHip");
  const label = document.getElementById("bfHipLabel");
  if (sex === "female") {
    hip.style.display = "block";
    label.style.display = "block";
  } else {
    hip.style.display = "none";
    label.style.display = "none";
  }
}

function calcBodyFat() {
  const sex = document.getElementById("bfSex").value;
  const height = parseFloat(document.getElementById("bfHeight").value);
  const neck = parseFloat(document.getElementById("bfNeck").value);
  const waist = parseFloat(document.getElementById("bfWaist").value);
  const hip = parseFloat(document.getElementById("bfHip").value);

  if (!height || !neck || !waist) return alert("Enter all required fields");

  let bf;
  if (sex === "male") {
    bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
  } else {
    if (!hip) return alert("Enter hip measurement");
    bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.221 * Math.log10(height)) - 450;
  }

  document.getElementById("bfResult").innerHTML = `Body Fat: <b>${bf.toFixed(1)}%</b>`;
}

// Ideal Weight
function calcIdeal() {
  const sex = document.getElementById("idealSex").value;
  const height = parseFloat(document.getElementById("idealHeight").value);
  if (!height) return alert("Enter height");
  const ideal = sex === "male" ? 50 + 0.9 * (height - 152) : 45.5 + 0.9 * (height - 152);
  document.getElementById("idealResult").innerHTML = `Ideal Weight: <b>${ideal.toFixed(1)} kg</b>`;
}

// WHR
function calcWHR() {
  const waist = parseFloat(document.getElementById("whrWaist").value);
  const hip = parseFloat(document.getElementById("whrHip").value);
  if (!waist || !hip) return alert("Enter waist and hip");
  const whr = waist / hip;
  document.getElementById("whrResult").innerHTML = `WHR: <b>${whr.toFixed(2)}</b>`;
}

// Share App
function shareApp() {
  if (navigator.share) {
    navigator.share({
      title: "RG Fitness App",
      text: "Check out RG Fitness App for all your body calculators!",
      url: window.location.href
    });
  } else {
    alert("Sharing not supported on this device.");
  }
}
