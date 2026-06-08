'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={`${styles.logo} headline-md`}>
          Lumina Architecture
        </Link>
        <div className={styles.navLinks}>
          <Link href="/portfolio" className={`${styles.link} label-sm`}>Portfolio</Link>
          <Link href="/services" className={`${styles.link} label-sm`}>Services</Link>
          <Link href="/about" className={`${styles.link} label-sm`}>About</Link>
          <Link href="/contact" className={`${styles.link} label-sm`}>Contact</Link>
          <Link href="/contact" className={`${styles.ctaButton} label-sm`}>Book Consultation</Link>
        </div>
        <button className={styles.mobileMenuBtn}>
          <span className={`material-symbols-outlined ${styles.menuIcon}`}>menu</span>
        </button>
      </div>
    </nav>
  );
}
