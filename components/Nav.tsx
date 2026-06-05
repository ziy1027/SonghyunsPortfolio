'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from '@/styles/nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={styles.nav}
      style={{ boxShadow: scrolled ? '0 4px 24px rgba(155,109,202,0.1)' : 'none' }}
    >
      <Link href="#home" className={styles.logo}>
        Songhyun&apos;s Portfolio
      </Link>
      <ul className={styles.links}>
        <li><a href="#about">About</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#projects">Project</a></li>
        <li><a href="#personal">Personal</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}
