function SkillBadge({ skill, color = "blue" }) {
  return (
    <span
      style={{
        backgroundColor: color,
        color: "white",
        padding: "5px 10px",
        borderRadius: "5px",
        margin: "4px",
        display: "inline-block"
      }}
    >
      {skill}
    </span>
  );
}

export default SkillBadge;