import styles from "@/styles/personal.module.css";

export default function Personal() {
  return (
    <section id="personal" className={styles.section}>
      <div className="section-header">
        <span className="section-eyebrow">Solo Work</span>
        <h2 className="section-title">
          Side <em>Projects</em>
        </h2>
        <p className={styles.sub}>
          아이디어를 직접 기획하고 혼자 만들어보는 사이드 프로젝트
        </p>
      </div>
      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.thumb}>
            <div className={styles.starBg} />
            <div className={styles.thumbContent}>
              <span className={styles.thumbIcon}>🌙</span>
              <span className={styles.thumbTitle}>StarNight</span>
            </div>
          </div>
          <div className={styles.body}>
            <div className={styles.cardName}>StarNight</div>
            <p className={styles.sub}>Claude Code 바이브 코딩 수련 중 🌙</p>
            <div className={styles.desc}>
              달의 위상과 날씨를 결합해 별 관측 최적일을 알려주는 한국어 웹앱.
              그믐(달이 없는 날)이 별 보기 가장 좋은 날 — 양력 달력에 음력과 달
              모양을 함께 표시하고, 현재 위치의 운량 데이터를 결합해 별 관측
              지수(0~100점)를 계산합니다.
            </div>
            <div className={styles.tags}>
              <span className={styles.tag}>달력 UI</span>
              <span className={styles.tag}>음력/양력</span>
              <span className={styles.tag}>날씨 API</span>
              <span className={styles.tag}>관측 지수</span>
            </div>
            <div className="proj-actions">
              <a
                href="https://star-night-songhyun.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="proj-link"
              >
                배포 보기 ↗
              </a>
              <a
                href="https://github.com/ziy1027/StarNight_Songhyun"
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
