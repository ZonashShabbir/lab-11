
import ProfileCard from "./ProfileCard";
import styles from "./ProfileList.module.css";

function ProfileList({ profiles, onContact }) {
  return (
    <div className={styles.profileList}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {profile.id === 1 && (
            <p>Mentor of the month</p>
          )}
        </ProfileCard>
      ))}
    </div>
  );
}

export default ProfileList;
