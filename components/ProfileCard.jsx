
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
    <div
      className={`${styles.card} ${
        isAvailable ? styles.available : styles.unavailable
      }`}
    >
      <h2 className={styles.name}>{name}</h2>

      <p className={styles.role}>{role}</p>

      <h4>Skill Level: {level}%</h4>

      <div className={styles.levelContainer}>
        <div
          style={{
            width: `${level}%`,
            height: "10px",
            backgroundColor: "#2563eb",
            borderRadius: "10px"
          }}
        ></div>
      </div>

      <p>
        Status: {isAvailable ? "Available" : "Not available"}
      </p>

      {!isAvailable && <p>Not available</p>}

      <SkillList skills={skills} />

      <p className={styles.email}>Email: {email}</p>

      {children}

      <button
        className={styles.contactButton}
        onClick={() => onContact(name)}
      >
        Contact
      </button>
    </div>
  );
}

export default ProfileCard;
