import styles from "@/styles/contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="section-header">
        <span className="section-eyebrow">Let&apos;s Connect</span>
        <h2 className="section-title">
          Get in <em>Touch</em>
        </h2>
      </div>
      <div className={styles.email}>ziy1027@naver.com</div>
      <p className={styles.note}>
        사수 없이 8년, 이제는 팀과 함께 성장하고 싶습니다!{" "}
      </p>
      <div className={styles.btns}>
        <a href="tel:010-2482-4869" className={styles.btn}>
          📞 010.2482.4869
        </a>
        <a href="mailto:ziy1027@naver.com" className={styles.btn}>
          ✉️ 이메일 보내기
        </a>
      </div>
    </section>
  );
}
