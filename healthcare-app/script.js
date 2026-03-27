document.getElementById("supportForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let issue = document.querySelector("textarea").value.toLowerCase().trim();
  let response = "";

  if (issue.includes("fever") || issue.includes("cold")) {
    response = "🤒 Mild illness detected. Stay hydrated and rest.";
  } 
  else if (issue.includes("headache")) {
    response = "💊 Take rest and drink water.";
  }
  else if (issue.includes("emergency") || issue.includes("urgent")) {
    response = "⚠️ Please contact emergency services immediately!";
  } 
  else if (issue.includes("pain")) {
    response = "😷 It may be body pain. Consider consulting a doctor.";
  }
  else {
    response = "✅ Thank you! We will contact you soon.";
  }

  document.getElementById("response").innerText = response;
});