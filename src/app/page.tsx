import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroBg}>
          <Image 
            src="https://lh3.googleusercontent.com/aida/AP1WRLsOPZKsaaDdtprXvlInoDFFuBqBoXV_kc_XatJxw1GKFdVH9fGQPIq42_GDI2w1cex8QAjR9RZ7cPQyQLmWsnsSwfmEFWCThHZT0H-6zJUvyWSHbVZmriwd_V_hOkM7OQCqXKzLg2bKBKyUVSL1yQK5yN5GmO3Nr0QGo_WrZIBR6FiJ9IFVs6Bxqbald_6TcW_D5DNduwEMykhOG6geiMWgdOBqX2lHel92FT_zVlp59w-Vci7RhxCUZw"
            alt="Hero Image"
            fill
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={`${styles.heroTitle} display-lg`}>
              Sculpting Light,<br />Designing Life
            </h1>
            <p className={`${styles.heroDesc} body-lg`}>
              We craft spaces that resonate with clarity, purpose, and enduring elegance. High-end modernism rooted in spatial harmony.
            </p>
            <div>
              <Link href="#portfolio" className={`${styles.heroBtn} label-sm`}>
                VIEW PORTFOLIO
                <span className={`material-symbols-outlined ${styles.heroBtnIcon}`}>arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Philosophy Section */}
      <section className={styles.philosophy}>
        <div className={styles.philGrid}>
          <div className={styles.philText}>
            <span className={`${styles.philTag} label-sm`}>OUR PHILOSOPHY</span>
            <h2 className={`${styles.philTitle} headline-lg`}>Form follows feeling.</h2>
            <p className={`${styles.philDesc} body-md`}>
              At Lumina Architecture, we believe that true luxury lies in restraint. Our approach marries rigorous geometric discipline with a profound sensitivity to natural light and material truth.
            </p>
            <p className={`${styles.philDesc2} body-md`}>
              We do not merely build structures; we orchestrate environments that elevate the human experience, creating sanctuaries of calm in a complex world.
            </p>
            <Link href="/about" className={`${styles.philLink} label-sm`}>
              READ OUR STORY
            </Link>
          </div>
          <div className={styles.philImgContainer}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLuwpltFQGWQFn8_mWukBVaIta_kNcB9-yH_znC2_gQnYy0b-Wk7cbTFxEMEOEhNsVq2B7wi1j2KUvCwV6XP-4b1nZAVMwS5TYcjJNHud3COhyW2On81sR7rXsvaOPsWvS1yRg29Lo0SGokcyw7wbkzRyYq0Un68BexxtgBCA8TIH1Wj73DjKkO0XS2Bz51khN0Jk1t9N1Zz_5AlEj0jQ_iOEXiWQiFWcIZ9LBqpMiTV1nJWFBlQmTUs"
              alt="Philosophy"
              fill
              className={styles.philImg}
            />
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className={styles.portfolio} id="portfolio">
        <div className={styles.portHeader}>
          <div>
            <span className={`${styles.portTag} label-sm`}>SELECTED WORKS</span>
            <h2 className={`${styles.portTitle} headline-md`}>Featured Projects</h2>
          </div>
          <Link href="/portfolio" className={`${styles.portViewAll} label-sm`}>
            VIEW ALL
          </Link>
        </div>
        <div className={styles.portGrid}>
          {/* Project 1 */}
          <Link href="/portfolio" className={`${styles.projItem} ${styles.proj1}`}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLsBAxr2XGZw_cLeajDguOLsh3hMJo4oUA_noOumZ7_KT8KaEwzlhuq6cE2NdxJXqlMRp7FIZNPU6WGZqaxjZMZb-k5fcjgtL0zA-9TetLfPgToldGHRWSjIkN5qeVVZ-QGX1woW2W6mz8PbHCbg8AysXZqgTiWBhNSfldI3RfisoJDNgsdtolvoe8KmwAYKryRJTfmnan3CpGzAZBsZnouK8CgJEpyiYxGrW8L1aDhiMz5_MTffwcbjuQ"
              alt="Villa Aether"
              fill
              className={styles.projImg}
            />
            <div className={styles.projOverlay}></div>
            <div className={styles.projText}>
              <h3 className={`${styles.projTitle} headline-md`}>Villa Aether</h3>
              <p className="label-sm">RESIDENTIAL / MALIBU</p>
            </div>
          </Link>
          
          {/* Project 2 */}
          <Link href="/portfolio" className={`${styles.projItem} ${styles.proj2}`}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLtvCICtq9pD7EykuRAuExh73elclGCKokiAJYilLiPFW_ZGccVaPoeeBhNtu4LKttVTCSsdbGIxFfnknbPGApLtWz6jV8DNakIVCZnr_TFPZFh0lWQqPCkmW-TErouwFtCIfwA1UxOpjvIDHu9NXAM24h9kOmpC9o0TeTsHSmbJhvkXP010k74VEupXwQVTqZigDtRcPAucV3A2C8c6Y5imN2eUnUQ8hAv2J6kyuwYe8mGkJze7u8KW"
              alt="The Nexus"
              fill
              className={styles.projImg}
            />
            <div className={styles.projOverlay}></div>
            <div className={styles.projText}>
              <h3 className={`${styles.projTitle} headline-md`}>The Nexus</h3>
              <p className="label-sm">COMMERCIAL / LONDON</p>
            </div>
          </Link>
          
          {/* Project 3 */}
          <Link href="/portfolio" className={`${styles.projItem} ${styles.proj3}`}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLtF4yhrSDWVq0gWAtWWSWfxQ39_RkRKU7E4b9snthDFsBbFLZvL3okVu1UQWFSQjovCkm7O1mxQ-HlaRTQZU4wUxwD6b3JVx3aImlx_vHD4fwIdkrXN0re29ODisxliMZSTKrA_xbVXhmopIgicl-UaJraxo3CPiSd7jLmk44mfbN0AqLnL8-ZZXRiFlqyd9gANvTqmffOWTbe-v7KqHwuSQ0_0H4MimDsl6jfTBdje_psMmpj0FEeZ"
              alt="Obsidian House"
              fill
              className={styles.projImg}
            />
            <div className={styles.projOverlay}></div>
            <div className={styles.projText}>
              <h3 className={`${styles.projTitle} headline-md`}>Obsidian House</h3>
              <p className="label-sm">INTERIOR / NEW YORK</p>
            </div>
          </Link>

          {/* Project 4 */}
          <Link href="/portfolio" className={`${styles.projItem} ${styles.proj4}`}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLt40PqzZZb7D8Mq15tbFxmplqI05vFqMyjU6rQG0KYc9sjfgLbFFWFVk7L0pJh_vaIdNG9eCGkehgz-O0TYH8mRUtcTGLyAbkTIf8TBUqCHH5r_0Z8fBgziAz6Ok-FOzGo2v5rE64qsuT9tYSoKvj-m-LMDbfyspXcOluHI1CkuDyYHuV3HIJyAP_WT0Mio9kToKaV-kCK-z2nMxbZYI4g_54jUagGcqhWIEr7EOnihonX0oj6zUv8F"
              alt="Lumina Pavilion"
              fill
              className={styles.projImg}
            />
            <div className={styles.projOverlay}></div>
            <div className={styles.projText}>
              <h3 className={`${styles.projTitle} headline-md`}>Lumina Pavilion</h3>
              <p className="label-sm">CULTURAL / TOKYO</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testi}>
        <div className={styles.testiInner}>
          <span className={`material-symbols-outlined ${styles.testiIcon}`}>format_quote</span>
          <p className={`${styles.testiQuote} headline-md`}>
            "Lumina Architecture possesses an extraordinary ability to translate abstract visions into tangible, breathtaking spaces. Their rigorous attention to detail and unwavering commitment to quality resulted in a home that exceeds all our expectations."
          </p>
          <div className={`${styles.testiAuthor} label-sm`}>ELENA ROSTOVA</div>
          <div className={`${styles.testiRole} body-md`}>Private Client, Villa Aether</div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaGrid}>
          <div className={styles.ctaText}>
            <h2 className={`${styles.ctaTitle} display-lg`}>Ready to realize your vision?</h2>
            <p className={`${styles.ctaDesc} body-lg`}>
              Contact us to discuss your upcoming residential or commercial project.
            </p>
          </div>
          <div className={styles.ctaAction}>
            <Link href="/contact" className={`${styles.ctaBtn} label-sm`}>
              GET IN TOUCH
              <span className={`material-symbols-outlined ${styles.ctaBtnIcon}`}>arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
