import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const exportToExcel = (
  columnDefs,
  filteredData,
  fileName = "employees.xlsx",
) => {
  const visibleFields = columnDefs
    .filter((col) => !col.hide)
    .map((col) => ({ field: col.field, headerName: col.headerName }));

  const exportData = filteredData.map((row) => {
    const obj = {};
    visibleFields.forEach(({ field, headerName }) => {
      let value = row[field];

      if (Array.isArray(value)) {
        value = value.join(", ");
      } else if (value instanceof Date) {
        value = value.toLocaleDateString();
      } else if (value === null || value === undefined) {
        value = "—";
      }

      obj[headerName] = value;
    });
    return obj;
  });

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(blob, fileName);
};

export default exportToExcel;
