
function SkillBadge({ skill, color = "#dbeafe" }) {
  return (
    <span
      style={{
        backgroundColor: color,
        color: "#1e3a8a",
        padding: "6px 10px",
        borderRadius: "15px",
        margin: "4px",
        display: "inline-block",
        fontSize: "13px"
      }}
    >
      {skill}
    </span>
  );
}

export default SkillBadge;
