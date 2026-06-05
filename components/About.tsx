import styles from '@/styles/about.module.css'
import { profile, education, experience, skills, tools, licenses } from '@/data/portfolio'

export default function About() {
  return (
    <section id="about">
      <div className="section-header">
        <span className="section-eyebrow">Introduction</span>
        <h2 className="section-title">About <em>Songhyun</em></h2>
      </div>
      <div className={styles.wrap}>
        <div className={styles.grid}>

          {/* Left column */}
          <div>
            <p className={styles.blockLabel}>Profile</p>
            {profile.map(({ k, v }) => (
              <div className={styles.profileRow} key={k}>
                <span className={styles.profileKey}>{k}</span>
                <span className={styles.profileVal}>{v}</span>
              </div>
            ))}

            <p className={styles.blockLabel}>Education</p>
            {education.map(({ name, period, detail }) => (
              <div className={styles.eduItem} key={name}>
                <div className={styles.eduHeader}>
                  <span className={styles.eduName}>{name}</span>
                  {period && <span className={styles.eduPeriod}>{period}</span>}
                </div>
                <div className={styles.eduDetail}>{detail}</div>
              </div>
            ))}
          </div>

          {/* Right column */}
          <div>
            <p className={styles.blockLabel}>Work Experience</p>
            {experience.map(({ co, role, detail }) => (
              <div className={styles.expItem} key={co}>
                <div className={styles.expDot} />
                <div>
                  <div className={styles.expCoRow}>
                    <span className={styles.expCo}>{co}</span>
                    {detail && <span className={styles.expDetail}>{detail}</span>}
                  </div>
                  <div className={styles.expRole}>{role}</div>
                </div>
              </div>
            ))}

            <p className={styles.blockLabel}>Skills</p>
            <div className={styles.skillWrap}>
              {skills.map((s) => <span className={styles.skillTag} key={s}>{s}</span>)}
            </div>

            <p className={styles.blockLabel}>Design Tools</p>
            <div className={styles.toolWrap}>
              {tools.map((t) => <span className={styles.toolTag} key={t}>{t}</span>)}
            </div>

            <p className={styles.blockLabel}>License</p>
            <div className={styles.licWrap}>
              {licenses.map((l, i) => <div className={styles.licCard} key={i}>{l}</div>)}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
