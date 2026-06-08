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
          <span className={`${styles.sectionTitle} label-sm`}>Connect</span>
          <Link href="#" className={`${styles.link} body-md`}>Instagram</Link>
          <Link href="#" className={`${styles.link} body-md`}>LinkedIn</Link>
          <Link href="#" className={`${styles.link} body-md`}>Journal</Link>
        </div>
        <div className={styles.linkCol}>
          <span className={`${styles.sectionTitle} label-sm`}>Legal</span>
          <Link href="#" className={`${styles.link} body-md`}>Privacy Policy</Link>
          <p className={`${styles.copyright} label-sm`}>
            © 2024 Lumina Architecture. Crafted for Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
