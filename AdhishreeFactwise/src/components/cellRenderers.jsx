export const StatusBadge = ({ value }) => (
  <span
    style={{
      background: value ? "#ecfdf5" : "#f3f4f6",
      color: value ? "#059669" : "#6b7280",
      padding: "2px 10px",
      borderRadius: "999px",
      fontWeight: 600,
      fontSize: "12px",
    }}
  >
    {value ? "Active" : "Not Active"}
  </span>
);

export const SkillsRenderer = (props) => {
  const skills = props.value || [];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "4px",
        padding: "4px 0",
      }}
    >
      {skills.map((skill, idx) => (
        <span
          key={idx}
          style={{
            padding: "2px 8px",
            borderRadius: "4px",
            backgroundColor: "#e0e7ff",
            color: "#3730a3",
            fontSize: "11px",
            fontWeight: "500",
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
};

export const SalaryRenderer = ({ value }) => {
  return (
    <span style={{ fontWeight: "600", color: "#059669" }}>
      ${value.toLocaleString()}
    </span>
  );
};

export const PerformanceRatingRenderer = (props) => {
  const rating = props.value;

  const getColor = (rating) => {
    if (rating >= 4.5) return "#10b981";
    if (rating >= 4.0) return "#3b82f6";
    if (rating >= 3.5) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          backgroundColor: getColor(rating),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
          fontSize: "13px",
          flexShrink: 0,
        }}
      >
        {rating}
      </div>
    </div>
  );
};
