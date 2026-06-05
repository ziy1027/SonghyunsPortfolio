import styles from "@/styles/projects.module.css";
import { projects } from "@/data/portfolio";

const thumbMap = {
  rolling: styles.thumbRolling,
  whyne: styles.thumbWhyne,
  coworkers: styles.thumbCoworkers,
} as const;

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-header">
        <span className="section-eyebrow">Frontend Dev</span>
        <h2 className="section-title">
          Team <em>Projects</em>
        </h2>
      </div>
      <div className={styles.grid}>
        {projects.map(({ name, thumb, desc, roles, url, github }) => (
          <div className={styles.card} key={name}>
            <div className={`${styles.thumb} ${thumbMap[thumb]}`}>{name}</div>
            <div className={styles.body}>
              <div className={styles.projName}>{name}</div>
              <div className={styles.desc}>{desc}</div>
              <div className={styles.roleLabel}>My Role</div>
              <div className={styles.roleList}>
                {roles.map((r, i) => (
                  <span key={i}>
                    {r}
                    {i < roles.length - 1 ? <br /> : null}
                  </span>
                ))}
              </div>
              <div className="proj-actions">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-link"
                >
                  배포 보기 ↗
                </a>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
