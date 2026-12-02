const form = document.querySelector("#enquiry-form");
const status = document.querySelector("#form-status");
const year = document.querySelector("#current-year");

year.textContent = new Date().getFullYear();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  const data = new FormData(form);
  const enquiry = [
    "G1RAN enquiry",
    "==============",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Interested in: ${data.get("interest")}`,
    "",
    "Message:",
    data.get("message"),
    "",
    "This file was prepared locally by the G1RAN website prototype."
  ].join("\r\n");

  const file = new Blob([enquiry], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "g1ran-enquiry.txt";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  status.textContent = "Your enquiry note has been downloaded. It has not been sent to G1RAN.";
});
