'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

const links = [
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className={`${styles.navbar} ${scrolled || open ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={`${styles.logo} headline-md`} onClick={close}>
          Lumina Architecture
        </Link>
        <div id="nav-links" className={`${styles.navLinks} ${open ? styles.navLinksOpen : ''}`}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className={`${styles.link} label-sm`} onClick={close}>
              {label}
            </Link>
          ))}
          <Link href="/contact" className={`${styles.ctaButton} label-sm`} onClick={close}>
            Book Consultation
          </Link>
        </div>
        <button
          type="button"
          className={styles.mobileMenuBtn}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          <span className={`material-symbols-outlined ${styles.menuIcon}`} aria-hidden="true">
            {open ? 'close' : 'menu'}
          </span>
        </button>
      </div>
    </nav>
  );
}
