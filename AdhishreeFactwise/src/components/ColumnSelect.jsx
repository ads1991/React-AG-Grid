import { useState } from "react";
import "./ColumnSelect.css";

const ColumnSelect = ({ columns, onColumnToggle, onReset }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleToggle = (field) => {
    onColumnToggle(field);
  };

  const handleReset = () => {
    onReset();
    setIsOpen(false);
  };

  return (
    <div className="column-select">
      <button className="column-select-btn" onClick={toggleDropdown}>
        <span className="btn-text">Select Columns</span>
      </button>

      {isOpen && (
        <div className="column-select-dropdown">
          <div className="dropdown-header">
            <h3>Customize Columns</h3>
            <button className="reset-btn" onClick={handleReset}>
              Reset to Default
            </button>
          </div>

          <div className="dropdown-content">
            {columns.map((column) => (
              <label key={column.field} className="column-item">
                <input
                  type="checkbox"
                  checked={!column.hide}
                  disabled={column.field === "firstName"}
                  onChange={() => handleToggle(column.field)}
                />
                <span className={column.field === "firstName" ? "locked" : ""}>
                  {column.headerName}
                </span>
              </label>
            ))}
          </div>

          <div className="dropdown-footer">
            <button className="apply-btn" onClick={() => setIsOpen(false)}>
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColumnSelect;
