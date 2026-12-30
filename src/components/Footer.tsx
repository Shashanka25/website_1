import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brandCol}>
          <Link href="/" className={`${styles.logo} headline-md`}>
            Lumina Architecture
          </Link>
          <p className={`${styles.description} body-md`}>
            Crafting spatial experiences through rigorous geometry and natural light.
          </p>
        </div>
        <div className={styles.linkCol}>
          <span className={`${styles.sectionTitle} label-sm`}>Explore</span>
          <Link href="/portfolio" className={`${styles.link} body-md`}>Portfolio</Link>
          <Link href="/services" className={`${styles.link} body-md`}>Services</Link>
        </div>
        <div className={styles.linkCol}>
          <span className={`${styles.sectionTitle} label-sm`}>Studio</span>
          <Link href="/about" className={`${styles.link} body-md`}>About</Link>
          <Link href="/contact" className={`${styles.link} body-md`}>Contact</Link>
        </div>
      </div>
      <p className={`${styles.copyright} label-sm`}>
        © 2024 Lumina Architecture. Crafted for Excellence.
      </p>
    </footer>
  );
}
