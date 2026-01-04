function updateAmount() {
  const temple = document.getElementById("temple").value;
  const pkg = document.getElementById("package").value;
  let amount = "";

  if (pkg === "Normal Puja") amount = 301;
  if (pkg === "Special Puja") amount = 501;

  document.getElementById("amount").value = amount;
}

function submitBooking(e) {
  e.preventDefault();

  const data = {
    name: name.value,
    gotra: gotra.value,
    address: address.value,
    contact: contact.value,
    whatsapp: whatsapp.value,
    temple: temple.value,
    package: package.value,
    amount: amount.value,
    utr: utr.value
  };

  fetch("PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE", {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" }
  })
  .then(res => res.json())
  .then(r => {
    if (r.success) {
      alert("Booking submitted successfully.");
      window.open(`https://wa.me/9007376378?text=${encodeURIComponent(JSON.stringify(data, null, 2))}`);
    } else {
      alert("Submission failed. Please WhatsApp or call.");
    }
  })
  .catch(() => alert("Error. Please WhatsApp or call."));
}
