import Image from 'next/image';
import Link from 'next/link';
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
          <div className={`${styles.serviceContent} ${styles.serviceContentRight}`}>
            <span className={`${styles.serviceNum} label-sm uppercase tracking-widest`}>01</span>
            <h2 className={`${styles.serviceTitle} headline-lg`}>Residential Architecture</h2>
            <p className={`${styles.serviceDesc} body-md`}>
              Creating sanctuaries of calm and permanence. Our residential work focuses on establishing a profound connection between the dwelling, its inhabitants, and the surrounding environment. We utilize natural light as a primary building material, sculpting spaces that evolve beautifully throughout the day.
            </p>
            <Link href="#" className={`${styles.serviceLink} label-sm uppercase tracking-widest`}>
              <span>Explore Residential</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          <div className={styles.serviceImageWrapper}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLsE1nyg072ckapX0AwxDub305PzbT3adrtCYxQPJXho9Wqpi9an3OQU1nGGABkr5IqgArt4swjR-5g8KxuLo40bLYl0sJ0S7erLyTRz7fwi6EQHzvo1Sj1jikyM3wLtqqIU2WKjtb4NY6XFuVOFz_vpn9zazdEFdOB8vmRDBqr3xYfoM4azXpRYCZtihbV0mghwLj0ka2F2T14Z9TA_50hYmWqikdjU9Qe3tbYVYCbM-Yc7lE7l_xJzgw"
              alt="Modern minimalist home exterior"
              fill
              className={styles.serviceImage}
            />
          </div>
        </div>
      </section>

      {/* Service 2: Commercial Design */}
      <section className={styles.serviceBlock}>
        <div className={styles.serviceGrid}>
          <div className={styles.serviceImageWrapper}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLsXpnvBqAbtA8TmxY6SZCrk-qKPFWfXkJ8PIPA_fjxvoFLhxALzBLuArNXtErp_vxKjhzvP76C-PzNZFXc0YJ5kdeHdGbNPzgQdN6HkrMUrCVIU2LPwDvk9LBDghvkGVB_CPjilnGNeHXqHDXB-y7biVWVmchYnwlu0BjnE0JG-5AgoJFnTUnTLgZ6RvcaWDj6BIJVVpBx2GcXbkWGhN807HkgaRvGTtIm77sc4BSO_h6EEoWYmY2z8Kg"
              alt="Modern commercial office interior"
              fill
              className={styles.serviceImage}
            />
          </div>
          <div className={`${styles.serviceContent} ${styles.serviceContentLeft}`}>
            <span className={`${styles.serviceNum} label-sm uppercase tracking-widest`}>02</span>
            <h2 className={`${styles.serviceTitle} headline-lg`}>Commercial Design</h2>
            <p className={`${styles.serviceDesc} body-md`}>
              Architectural strategies for the modern enterprise. We design commercial environments that reflect brand identity while fostering productivity and well-being. Our approach balances aesthetic restraint with functional adaptability, ensuring spaces remain relevant and inspiring for decades.
            </p>
            <Link href="#" className={`${styles.serviceLink} label-sm uppercase tracking-widest`}>
              <span>Explore Commercial</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Service 3: Interior Styling */}
      <section className={`${styles.serviceBlock} ${styles.serviceBorderBottom} ${styles.serviceBlock3}`}>
        <div className={styles.serviceGrid}>
          <div className={`${styles.serviceContent} ${styles.serviceContentRight}`}>
            <span className={`${styles.serviceNum} label-sm uppercase tracking-widest`}>03</span>
            <h2 className={`${styles.serviceTitle} headline-lg`}>Interior Styling</h2>
            <p className={`${styles.serviceDesc} body-md`}>
              The curation of space. Beyond the structural shell, we offer comprehensive interior styling services. We meticulously select furnishings, textures, and art pieces that complement the architectural intent, creating a cohesive narrative of understated elegance and tactile richness.
            </p>
            <Link href="#" className={`${styles.serviceLink} label-sm uppercase tracking-widest`}>
              <span>Explore Interiors</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          <div className={styles.serviceImageWrapper}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLvq_PJdtz_J-ef3Mdpwi9Ws9LpTddVRdceb6I--EZ-mqhUjukfjzN-IiYdrbl_rZI_ugyW5Lsx-ESvOTg-PXM39zI_pBD-uBAfJFqVy7EQrVrVqPYNLE-EfpDMaS6pCpvWGZL3PvGm948O3wl7P1g3v9_kOIDt2GcCaKkmAuBEbNDUW_Esp5AdHlJXG_ISqUcYPB-fwJZ4cNDiGD4FY2HrRwt7CTxrLipVwmcaWnx7OQFKJbvQfmLbeQw"
              alt="Minimalist interior details"
              fill
              className={styles.serviceImage}
            />
          </div>
        </div>
      </section>

      {/* Request a Quote / Booking */}
      <section className={styles.formSection}>
        <div className={styles.formContainer}>
          <h2 className={`${styles.formTitle} display-lg`}>Initiate a Project</h2>
          <p className={`${styles.formDesc} body-md`}>
            We accept a limited number of commissions annually to ensure meticulous attention to detail. Contact our studio to discuss your architectural vision and request a preliminary consultation.
          </p>
          <form className={styles.form}>
            <div>
              <label className={`${styles.formLabel} label-sm uppercase tracking-widest`}>Name</label>
              <input className={`${styles.inputMinimal} body-md`} placeholder="Enter your full name" type="text" />
            </div>
            <div>
              <label className={`${styles.formLabel} label-sm uppercase tracking-widest`}>Email Address</label>
              <input className={`${styles.inputMinimal} body-md`} placeholder="Enter your email" type="email" />
            </div>
            <div>
              <label className={`${styles.formLabel} label-sm uppercase tracking-widest`}>Project Inquiry</label>
              <textarea className={`${styles.inputMinimal} body-md`} placeholder="Briefly describe your project intent..." style={{ height: '6rem' }}></textarea>
            </div>
            <div className={styles.submitBtnContainer}>
              <button className={`${styles.submitBtn} label-sm uppercase tracking-widest`} type="submit">
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
