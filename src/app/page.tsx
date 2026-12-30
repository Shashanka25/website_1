import Image from 'next/image';
import Link from 'next/link';
import { photo } from '@/lib/photos';
import { projects } from '@/lib/projects';
import styles from './page.module.css';

const layout = [styles.proj1, styles.proj2, styles.proj3, styles.proj4];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroBg}>
          <Image 
            src={photo('1600585154340-be6161a56a0c')}
            alt="Modern timber and glass house at dusk"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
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
          <div className={`${styles.philText} reveal`}>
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
          <div className={`${styles.philImgContainer} parallax`}>
            <Image 
              src={photo('1494438639946-1ebd1d20bf85')}
              alt="Wall lamp against a sage green wall"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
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
          {projects.slice(0, 4).map((project, i) => (
            <Link
              key={project.title}
              href={`/portfolio?category=${project.category.toLowerCase()}`}
              className={`${styles.projItem} ${layout[i]} parallax`}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className={styles.projImg}
              />
              <div className={styles.projOverlay}></div>
              <div className={styles.projText}>
                <h3 className={`${styles.projTitle} headline-md`}>{project.title}</h3>
                <p className="label-sm">{project.category} / {project.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testi}>
        <div className={`${styles.testiInner} reveal`}>
          <span className={`material-symbols-outlined ${styles.testiIcon}`}>format_quote</span>
          <p className={`${styles.testiQuote} headline-md`}>
            &ldquo;Lumina Architecture possesses an extraordinary ability to translate abstract visions into tangible, breathtaking spaces. Their rigorous attention to detail and unwavering commitment to quality resulted in a home that exceeds all our expectations.&rdquo;
          </p>
          <div className={`${styles.testiAuthor} label-sm`}>ELENA ROSTOVA</div>
          <div className={`${styles.testiRole} body-md`}>Private Client, Villa Aether</div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaGrid}>
          <div className={`${styles.ctaText} reveal`}>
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
