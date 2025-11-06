function generateSeating() {
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);
  const startRoll = parseInt(document.getElementById("startRoll").value);
  const seatingArea = document.getElementById("seatingArea");

  if (!rows || !cols || !startRoll) {
    seatingArea.innerHTML = "<p style='color:red;'>⚠️ Please fill all fields correctly!</p>";
    return;
  }

  let rollNumber = startRoll;
  let tableHTML = "<div class='hall'><table>";

  for (let i = 0; i < rows; i++) {
    tableHTML += "<tr>";
    for (let j = 0; j < cols; j++) {
      tableHTML += `<td>${rollNumber}</td>`;
      rollNumber++;
    }
    tableHTML += "</tr>";
  }

  tableHTML += "</table></div>";
  seatingArea.innerHTML = tableHTML;
}
