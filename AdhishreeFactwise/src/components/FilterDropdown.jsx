import { useState } from "react";
import "./FilterDropdown.css";

const FilterDropdown = ({ label, options, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option) => {
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className="filter-dropdown">
      <span className="filter-label">{label}</span>
      <button
        className="filter-dropdown-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selected === "All" ? "All" : selected}</span>
        <span className="filter-arrow">▾</span>
      </button>

      {isOpen && (
        <div className="filter-dropdown-menu">
          {options.map((option) => (
            <div
              key={option}
              className={`filter-dropdown-item ${selected === option ? "active" : ""}`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
