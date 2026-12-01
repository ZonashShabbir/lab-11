
import SkillBadge from "./SkillBadge";

function SkillList({ skills = [] }) {
  return (
    <>
      <h3>Skills</h3>

      {skills.length === 0 ? (
        <p>No skills listed</p>
      ) : (
        <div>
          {skills.map((skill) => (
            <SkillBadge
              key={skill}
              skill={skill}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default SkillList;
