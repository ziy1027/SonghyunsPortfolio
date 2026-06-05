'use client'

import { useEffect, useRef } from 'react'
import styles from '@/styles/hero.module.css'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    for (let i = 0; i < 30; i++) {
      const s = document.createElement('div')
      s.className = styles.sparkle
      const size = 2 + Math.random() * 5
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;--d:${2 + Math.random() * 5}s;--dl:${Math.random() * 5}s;`
      hero.appendChild(s)
    }
  }, [])

  return (
    <section className={styles.hero} id="home" ref={heroRef}>
      <div className={styles.heroBg} />
      <div className={styles.content}>
        <h1 className={styles.title}>
          SongHyun&apos;s<br />Portfolio
        </h1>
        <p className={styles.sub}>Web Publisher &amp; Frontend Developer</p>
        <a href="#about" className={styles.cta}>Explore ↓</a>
      </div>
      <div className={styles.scrollLine}><span>Scroll</span></div>
    </section>
  )
}
