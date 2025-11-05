function calculateAge() {
  const fromDateStr = document.getElementById("fromDate").value;
  const toDateStr = document.getElementById("toDate").value;
  if (!fromDateStr || !toDateStr) {
    alert("Please enter both dates.");
    return;
  }
  const fromDate = new Date(fromDateStr);
  const toDate = new Date(toDateStr);
  let years = toDate.getFullYear() - fromDate.getFullYear();
  let months = toDate.getMonth() - fromDate.getMonth();
  let days = toDate.getDate() - fromDate.getDate();
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  document.getElementById("ageResult").innerText =`You are ${years} years  ${months} months and ${days} days old`;
}
