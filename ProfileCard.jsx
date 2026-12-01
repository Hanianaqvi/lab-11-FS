import SkillList from "./SkillList";
import styles from "./ProfileCard.module.css";

function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children
}) {
  return (
    <div className={`${styles.card} ${isAvailable ? styles.available : styles.notAvailable}`}>
      <h2>{name}</h2>
      <p>{role}</p>

      <p>
        {isAvailable ? "Available" : "Not available"}
      </p>

      <div className={styles.levelBar}>
        <div
          className={styles.levelFill}
          style={{ width: `${level}%` }}
        ></div>
      </div>

      <p>Skill Level: {level}%</p>

      <SkillList skills={skills} />

      <p>Email: {email}</p>

      {children}

      <button onClick={() => onContact(name)}>
        Contact
      </button>
    </div>
  );
}

export default ProfileCard;