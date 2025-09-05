import { jsPDF } from "jspdf";

// CSV Export
export function exportCSV(data, isMultiple = false) {
  let csvContent = "data:text/csv;charset=utf-8,";

  if (isMultiple) {
    csvContent += "Name,Notes,Completed,Itinerary Count,File Count\n";
    data.forEach((dest) => {
      csvContent += `${dest.name},"${dest.notes || ""}",${
        dest.completed ? "Yes" : "No"
      },${dest.itinerary.length},${dest.files.length}\n`;
    });
    downloadFile(csvContent, "destinations.csv");
  } else {
    csvContent += "Field,Value\n";
    csvContent += `Name,${data.name}\n`;
    csvContent += `Notes,"${data.notes || ""}"\n`;
    csvContent += `Completed,${data.completed ? "Yes" : "No"}\n`;
    csvContent += `Itinerary Count,${data.itinerary.length}\n`;
    csvContent += `File Count,${data.files.length}\n`;
    downloadFile(csvContent, `${data.name}.csv`);
  }
}

// PDF Export
export function exportPDF(data, isMultiple = false) {
  const doc = new jsPDF();

  if (isMultiple) {
    doc.setFontSize(16);
    doc.text("My Travel Destinations", 10, 10);

    data.forEach((dest, index) => {
      const y = 20 + index * 30;
      doc.setFontSize(12);
      doc.text(
        `${dest.name} - ${dest.completed ? "✓ Completed" : "In Progress"}`,
        10,
        y
      );
      if (dest.notes) {
        doc.text(`Notes: ${dest.notes}`, 10, y + 6);
      }
      doc.text(
        `Itinerary: ${dest.itinerary.length} | Files: ${dest.files.length}`,
        10,
        y + 12
      );
    });

    doc.save("destinations.pdf");
  } else {
    doc.setFontSize(16);
    doc.text(data.name, 10, 10);

    doc.setFontSize(12);
    doc.text(`Notes: ${data.notes || "None"}`, 10, 20);
    doc.text(
      `Status: ${data.completed ? "✓ Completed" : "In Progress"}`,
      10,
      30
    );
    doc.text(`Itinerary items: ${data.itinerary.length}`, 10, 40);
    doc.text(`Files: ${data.files.length}`, 10, 50);

    doc.save(`${data.name}.pdf`);
  }
}

function downloadFile(content, filename) {
  const encodedUri = encodeURI(content);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
