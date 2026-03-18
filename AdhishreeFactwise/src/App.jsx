import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { employees } from "./data/employees";
import { columnDefs as initialColumnDefs } from "./components/columnDefs";
import { useState, useCallback, useMemo } from "react";
import ColumnSelect from "./components/ColumnSelect";
import FilterDropdown from "./components/FilterDropdown";
import exportToExcel from "./utils/exportToExcel";

ModuleRegistry.registerModules([AllCommunityModule]);

const defaultColDef = {
  filter: false,
  wrapText: true,
  autoHeight: true,
};

function App() {
  const [columnDefs, setColumnDefs] = useState(() =>
    initialColumnDefs.map((col) => ({ ...col })),
  );

  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const departments = useMemo(
    () => ["All", ...new Set(employees.map((e) => e.department))],
    [],
  );

  const locations = useMemo(
    () => ["All", ...new Set(employees.map((e) => e.location))],
    [],
  );

  const statuses = ["All", "Active", "Inactive"];

  const filteredData = useMemo(() => {
    return employees.filter((emp) => {
      const deptMatch =
        selectedDept === "All" || emp.department === selectedDept;
      const locationMatch =
        selectedLocation === "All" || emp.location === selectedLocation;
      const statusMatch =
        selectedStatus === "All" ||
        (selectedStatus === "Active" && emp.isActive) ||
        (selectedStatus === "Inactive" && !emp.isActive);
      return deptMatch && locationMatch && statusMatch;
    });
  }, [selectedDept, selectedLocation, selectedStatus]);

  const handleColumnToggle = useCallback((field) => {
    setColumnDefs((prev) =>
      prev.map((col) =>
        col.field === field ? { ...col, hide: !col.hide } : col,
      ),
    );
  }, []);

  const handleResetColumns = useCallback(() => {
    setColumnDefs(initialColumnDefs.map((col) => ({ ...col })));
  }, []);

  const handleExport = useCallback(() => {
    exportToExcel(columnDefs, filteredData);
  }, [columnDefs, filteredData]);

  return (
    <div
      style={{
        width: "100%",
        padding: "16px",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          margin: "0 0 8px 0",
          fontSize: "40px",
          fontWeight: "700",
          color: "#1f2937",
        }}
      >
        Employee Dashboard
      </h1>
      <div style={{ display: "flex", gap: "32px" }}>
        <div>
          <p
            style={{
              margin: "0 0 4px 0",
              fontSize: "18px",
              fontWeight: "600",
              color: "#374151",
            }}
          >
            Features Added
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: "18px",
              fontSize: "16px",
              color: "#6b7280",
            }}
          >
            <li>Filter by Department, Location & Status</li>
            <li>Search by Employee, Position, Skills & Manager</li>
            <li>Toggle Column Visibility</li>
            <li>Export to Excel</li>
            <li>Pagination with adjustable page size</li>
          </ul>
        </div>
        <div>
          <p
            style={{
              margin: "0 0 4px 0",
              fontSize: "18px",
              fontWeight: "600",
              color: "#374151",
            }}
          >
            Desirable Features
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: "18px",
              fontSize: "16px",
              color: "#6b7280",
            }}
          >
            <li>Add MultiSelect to Department Location filters</li>
            <li>
              Export to CSV (would be helpful to reduce file size for large data
              sets)
            </li>
            <li>
              Min Max Filters for Numeric Values Like Salary and Performance
            </li>
          </ul>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "flex-end",
          margin: "12px 0",
        }}
      >
        <FilterDropdown
          label="Department"
          options={departments}
          selected={selectedDept}
          onSelect={setSelectedDept}
        />
        <FilterDropdown
          label="Location"
          options={locations}
          selected={selectedLocation}
          onSelect={setSelectedLocation}
        />
        <FilterDropdown
          label="Status"
          options={statuses}
          selected={selectedStatus}
          onSelect={setSelectedStatus}
        />
        <ColumnSelect
          columns={columnDefs}
          onColumnToggle={handleColumnToggle}
          onReset={handleResetColumns}
        />
        <button
          onClick={handleExport}
          style={{
            padding: "8px 16px",
            background: "#16a34a",
            border: "2px solid #16a34a",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            color: "white",
          }}
        >
          Export to Excel
        </button>
      </div>
      <div className="ag-theme-quartz" style={{ width: "100%" }}>
        <AgGridReact
          rowData={filteredData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50]}
          rowSelection="multiple"
          animateRows={false}
          domLayout="autoHeight"
        />
      </div>
    </div>
  );
}

export default App;
