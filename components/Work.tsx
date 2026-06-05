'use client'

import { useState } from 'react'
import styles from '@/styles/work.module.css'
import { workItems } from '@/data/portfolio'

export default function Work() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="work" className={styles.section}>
      <div className="section-header">
        <span className="section-eyebrow">Career</span>
        <h2 className="section-title"><em>Work</em> Experience</h2>
      </div>
      <div className={styles.wrap}>
        {workItems.map((item, i) => (
          <div className={`${styles.item}${openIndex === i ? ` ${styles.open}` : ''}`} key={i}>
            <button className={styles.header} onClick={() => toggle(i)}>
              <span className={styles.period}>{item.period}</span>
              <div className={styles.info}>
                <div className={styles.name}>{item.name}</div>
                <div className={styles.client}>{item.client}</div>
              </div>
              <div className={styles.arrow}>▾</div>
            </button>
            <div className={styles.body}>
              <div className={styles.bodyInner}>
                <p className={styles.desc}>{item.desc}</p>
                <div className={styles.tags}>
                  {item.tags.map((tag) => (
                    <span className={styles.tag} key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
