import Image from 'next/image';
import Link from 'next/link';
import InquiryForm from '@/components/InquiryForm';
import { photo } from '@/lib/photos';
import styles from './page.module.css';

export default function Services() {
  return (
    <>
      {/* Hero Header */}
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <h1 className={`${styles.heroTitle} display-lg`}>Bespoke Design Solutions</h1>
            <p className={`${styles.heroDesc} body-lg`}>
              We approach each project as a unique spatial challenge, blending rigorous architectural principles with a deep understanding of human experience. Our services are tailored to discerning clients who demand structural integrity and quiet luxury.
            </p>
          </div>
        </div>
      </section>

      {/* Service 1: Residential Architecture */}
      <section className={`${styles.serviceBlock} ${styles.serviceBorderTop} ${styles.serviceBlock1}`}>
        <div className={styles.serviceGrid}>
          <div className={`${styles.serviceContent} ${styles.serviceContentRight} reveal`}>
            <span className={`${styles.serviceNum} label-sm uppercase tracking-widest`}>01</span>
            <h2 className={`${styles.serviceTitle} headline-lg`}>Residential Architecture</h2>
            <p className={`${styles.serviceDesc} body-md`}>
              Creating sanctuaries of calm and permanence. Our residential work focuses on establishing a profound connection between the dwelling, its inhabitants, and the surrounding environment. We utilize natural light as a primary building material, sculpting spaces that evolve beautifully throughout the day.
            </p>
            <Link href="/portfolio?category=residential" className={`${styles.serviceLink} label-sm uppercase tracking-widest`}>
              <span>Explore Residential</span>
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <div className={`${styles.serviceImageWrapper} parallax`}>
            <Image 
              src={photo('1600596542815-ffad4c1539a9')}
              alt="White villa with a pool"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className={styles.serviceImage}
            />
          </div>
        </div>
      </section>

      {/* Service 2: Commercial Design */}
      <section className={styles.serviceBlock}>
        <div className={styles.serviceGrid}>
          <div className={`${styles.serviceImageWrapper} parallax`}>
            <Image 
              src={photo('1497366754035-f200968a6e72')}
              alt="Office with glass partitions"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className={styles.serviceImage}
            />
          </div>
          <div className={`${styles.serviceContent} ${styles.serviceContentLeft} reveal`}>
            <span className={`${styles.serviceNum} label-sm uppercase tracking-widest`}>02</span>
            <h2 className={`${styles.serviceTitle} headline-lg`}>Commercial Design</h2>
            <p className={`${styles.serviceDesc} body-md`}>
              Architectural strategies for the modern enterprise. We design commercial environments that reflect brand identity while fostering productivity and well-being. Our approach balances aesthetic restraint with functional adaptability, ensuring spaces remain relevant and inspiring for decades.
            </p>
            <Link href="/portfolio?category=commercial" className={`${styles.serviceLink} label-sm uppercase tracking-widest`}>
              <span>Explore Commercial</span>
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Service 3: Interior Styling */}
      <section className={`${styles.serviceBlock} ${styles.serviceBorderBottom} ${styles.serviceBlock3}`}>
        <div className={styles.serviceGrid}>
          <div className={`${styles.serviceContent} ${styles.serviceContentRight} reveal`}>
            <span className={`${styles.serviceNum} label-sm uppercase tracking-widest`}>03</span>
            <h2 className={`${styles.serviceTitle} headline-lg`}>Interior Styling</h2>
            <p className={`${styles.serviceDesc} body-md`}>
              The curation of space. Beyond the structural shell, we offer comprehensive interior styling services. We meticulously select furnishings, textures, and art pieces that complement the architectural intent, creating a cohesive narrative of understated elegance and tactile richness.
            </p>
            <Link href="/portfolio?category=interior" className={`${styles.serviceLink} label-sm uppercase tracking-widest`}>
              <span>Explore Interiors</span>
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <div className={`${styles.serviceImageWrapper} parallax`}>
            <Image 
              src={photo('1600210492486-724fe5c67fb0')}
              alt="Living room with framed prints"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className={styles.serviceImage}
            />
          </div>
        </div>
      </section>

      {/* Request a Quote / Booking */}
      <section className={styles.formSection}>
        <div className={`${styles.formContainer} reveal`}>
          <h2 className={`${styles.formTitle} display-lg`}>Initiate a Project</h2>
          <p className={`${styles.formDesc} body-md`}>
            We accept a limited number of commissions annually to ensure meticulous attention to detail. Contact our studio to discuss your architectural vision and request a preliminary consultation.
          </p>
          <InquiryForm className={styles.form}>
            <div>
              <label htmlFor="name" className={`${styles.formLabel} label-sm uppercase tracking-widest`}>Name</label>
              <input id="name" name="name" autoComplete="name" required className={`${styles.inputMinimal} body-md`} placeholder="Enter your full name" type="text" />
            </div>
            <div>
              <label htmlFor="email" className={`${styles.formLabel} label-sm uppercase tracking-widest`}>Email Address</label>
              <input id="email" name="email" autoComplete="email" required className={`${styles.inputMinimal} body-md`} placeholder="Enter your email" type="email" />
            </div>
            <div>
              <label htmlFor="inquiry" className={`${styles.formLabel} label-sm uppercase tracking-widest`}>Project Inquiry</label>
              <textarea id="inquiry" name="inquiry" required className={`${styles.inputMinimal} body-md`} placeholder="Briefly describe your project intent..." style={{ height: '6rem' }}></textarea>
            </div>
            <div className={styles.submitBtnContainer}>
              <button className={`${styles.submitBtn} label-sm uppercase tracking-widest`} type="submit">
                Submit Inquiry
              </button>
            </div>
          </InquiryForm>
        </div>
      </section>
    </>
  );
}
