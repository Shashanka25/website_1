import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Portfolio() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={`${styles.heroTitle} display-lg`}>Selected Works</h1>
          <p className={`${styles.heroDesc} body-lg`}>
            A curated collection of our most significant architectural endeavors. Each project represents our commitment to spatial rhythm, structural integrity, and aesthetic restraint, designed for those who appreciate quiet luxury and precision.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className={styles.filterBar}>
        <div className={styles.filterList}>
          <button className={`${styles.filterBtn} ${styles.filterBtnActive} label-sm uppercase tracking-widest`}>All</button>
          <button className={`${styles.filterBtn} label-sm uppercase tracking-widest`}>Residential</button>
          <button className={`${styles.filterBtn} label-sm uppercase tracking-widest`}>Commercial</button>
          <button className={`${styles.filterBtn} label-sm uppercase tracking-widest`}>Interior</button>
          <button className={`${styles.filterBtn} label-sm uppercase tracking-widest`}>Cultural</button>
        </div>
      </section>

      {/* Project Grid */}
      <section className={styles.projects}>
        <div className={styles.projectGrid}>
          
          {/* Project 1 */}
          <div className={`${styles.projectCard} ${styles.projectCard1}`}>
            <div className={`${styles.imageContainer} ${styles.img1}`}>
              <Image 
                src="https://lh3.googleusercontent.com/aida/AP1WRLuFqw_TEUb1AyVDsGMRplwWXHtK7G25rSKyCHHKAmUJRyASwBP27XITZ1qcLlHWuGrx3UrfFLMhjBW0IId4QG7bgRQqFdm77vj9jZ1dgPEPGNMsK2piDSltANFaXEAbWfvUcUJn-JLgqh8jY6ku0rkLGxktvKgcprEfp0NvV7q3OqqqsZKfMUGgkw3f_-eCQdhCxr3Hc6yhPt8mJS-OrepqmI8sJNQKaPLanYwIajNuzQy5K6jw7NP4XQ"
                alt="Modern Minimalist House Exterior"
                fill
                className={styles.projectImg}
              />
            </div>
            <div>
              <h2 className={`${styles.projectTitle} headline-md`}>The Glass Pavilion</h2>
              <p className={`${styles.projectCategory} label-sm uppercase tracking-widest`}>Residential — 2023</p>
            </div>
          </div>

          {/* Project 2 */}
          <div className={`${styles.projectCard} ${styles.projectCard2}`}>
            <div className={`${styles.imageContainer} ${styles.img2}`}>
              <Image 
                src="https://lh3.googleusercontent.com/aida/AP1WRLu95n4qcpJvt5a8lIT-Xw9uTmT0WfXMVE2viAL2GCxCdGMi2mWHOm27mNB37GFSy_PlSqruc28dSFETDI3Rhrh3LCI3AVF7luLXIkCL0UVnJMcD8nE9Tr2SLLZB1vgyMoXBn_BFHMzz1LDw7JJD8S3GM4jSN0YH-qaj9Qn5QsQSPkrr4AWpGKxy-hnJB9ue7bBvfChwxyTv0SUbCVzZm7IewyO8trwk7jIHraI9J1eZboHJnq9bVexTOQ"
                alt="Minimalist Office Interior"
                fill
                className={styles.projectImg}
              />
            </div>
            <div>
              <h2 className={`${styles.projectTitle} headline-md`}>Aura Headquarters</h2>
              <p className={`${styles.projectCategory} label-sm uppercase tracking-widest`}>Commercial — 2022</p>
            </div>
          </div>

          {/* Project 3 */}
          <div className={`${styles.projectCard} ${styles.projectCard3}`}>
            <div className={`${styles.imageContainer} ${styles.img3}`}>
              <Image 
                src="https://lh3.googleusercontent.com/aida/AP1WRLuS1c1zIFsL1OHHDR-yGkzVIUMzYY86vlYz0HLRUPLSPNAMGTsqx5OnFQHp2ba1gAffuSWNTq5KWQfT-MOdQ41t0gVnYt6Q0xfPTHVZIfUodXlhBpLg1DUvENWo_zWNe_Zu0e7qLxNKj_NpFExuCo4V9XEJjQUeg_ZYMv0uGUOItev4v12H74aPJn76V5HDN1-os3IsMvAfyQ0wSRUKCDIbVqjPvE75Rgp3l262b8tsGn4bpPeK8nQ9Hw"
                alt="Modern Museum Interior"
                fill
                className={styles.projectImg}
              />
            </div>
            <div>
              <h2 className={`${styles.projectTitle} headline-md`}>Apex Museum of Arts</h2>
              <p className={`${styles.projectCategory} label-sm uppercase tracking-widest`}>Cultural — 2024</p>
            </div>
          </div>

          {/* Project 4 */}
          <div className={`${styles.projectCard} ${styles.projectCard4}`}>
            <div className={`${styles.imageContainer} ${styles.img4}`}>
              <Image 
                src="https://lh3.googleusercontent.com/aida/AP1WRLuZBXRqD_BKrfotqJgfstBzqwEsu54_HfR-dliS3XdCMHPNPZYrA2U3LIdIZ87sUX5q2p_X1nUfxSVNq-XygJgq6Sx0_UILno5Vt5291X5RVA8zdqd4PzyQcoo1r_kpG4n-8T9lq66sxGJMNEwiWPATlGQYTBXikZre4slQcam3lrY7wGXoMrmUTAToPpFUNiUJcZN7VxiqxTOb980PAu7T59-100AgeeX4HTrpHgduH5wLdIqjsyPbTw"
                alt="Minimalist Kitchen Interior"
                fill
                className={styles.projectImg}
              />
            </div>
            <div>
              <h2 className={`${styles.projectTitle} headline-md`}>Residence 04</h2>
              <p className={`${styles.projectCategory} label-sm uppercase tracking-widest`}>Interior — 2021</p>
            </div>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={`${styles.ctaTitle} display-lg`}>Ready to realize your vision?</h2>
          <p className={`${styles.ctaDesc} body-lg`}>
            Let us shape the future of your space with unparalleled precision and design integrity.
          </p>
          <Link href="#" className={`${styles.ctaBtn} label-sm uppercase tracking-widest`}>
            Contact The Studio
          </Link>
        </div>
      </section>
    </>
  );
}
