import Image from 'next/image';
import styles from './page.module.css';

export default function Contact() {
  return (
    <main className={styles.contact}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={`${styles.headerTitle} display-lg`}>Get in Touch</h1>
        <p className={`${styles.headerDesc} body-lg`}>
          We invite inquiries for new commissions, collaborations, and media opportunities. Our studio operates globally from our headquarters in New York.
        </p>
      </header>

      {/* Content Grid */}
      <div className={styles.grid}>
        {/* Form Section */}
        <section className={styles.formSection}>
          <form className={styles.form}>
            <div className={styles.formRow}>
              {/* Input Group: Name */}
              <div className={styles.inputGroup}>
                <label className={`${styles.label} label-sm`} htmlFor="name">Name</label>
                <input className={`${styles.inputMinimal} body-md`} id="name" name="name" placeholder="Jane Doe" type="text" />
              </div>
              {/* Input Group: Email */}
              <div className={styles.inputGroup}>
                <label className={`${styles.label} label-sm`} htmlFor="email">Email</label>
                <input className={`${styles.inputMinimal} body-md`} id="email" name="email" placeholder="jane@example.com" type="email" />
              </div>
            </div>

            {/* Input Group: Project Type */}
            <div className={styles.inputGroup}>
              <label className={`${styles.label} label-sm`} htmlFor="project-type">Project Type</label>
              <select className={`${styles.inputMinimal} ${styles.selectMinimal} body-md`} id="project-type" name="project-type" defaultValue="">
                <option disabled value="">Select an option</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="cultural">Cultural / Institutional</option>
                <option value="other">Other Inquiry</option>
              </select>
              <div className={styles.selectIcon}>
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </div>

            {/* Input Group: Message */}
            <div className={styles.inputGroup}>
              <label className={`${styles.label} label-sm`} htmlFor="message">Message</label>
              <textarea className={`${styles.inputMinimal} ${styles.textareaMinimal} body-md`} id="message" name="message" placeholder="Tell us about your vision..." rows={4}></textarea>
            </div>

            {/* Submit Button */}
            <div>
              <button className={`${styles.submitBtn} label-sm uppercase`} type="submit">
                Submit Inquiry
              </button>
            </div>
          </form>
        </section>

        {/* Info & Map Section */}
        <aside className={styles.infoSection}>
          {/* Contact Details */}
          <div className={`${styles.contactDetails} ${styles.ghostBorder}`}>
            <h2 className={`${styles.detailsTitle} headline-md`}>Visit Our Studio</h2>
            <div className={styles.detailsList}>
              <div>
                <p className={`${styles.detailLabel} label-sm`}>Address</p>
                <p className={`${styles.detailValue} body-md`}>
                  120 Architecture Row, Suite 400<br />
                  New York, NY 10012
                </p>
              </div>
              <div>
                <p className={`${styles.detailLabel} label-sm`}>Contact</p>
                <p className={`${styles.detailValue} body-md`}>
                  +1 (212) 555-0198<br />
                  studio@luminaarch.com
                </p>
              </div>
              <div>
                <p className={`${styles.detailLabel} label-sm`}>Hours</p>
                <p className={`${styles.detailValue} body-md`}>
                  Monday – Friday: 9am – 6pm<br />
                  By Appointment Only
                </p>
              </div>
            </div>
          </div>

          {/* Map Graphic */}
          <div className={`${styles.mapWrapper} ${styles.ghostBorder}`}>
            <Image 
              src="https://lh3.googleusercontent.com/aida/AP1WRLsFhRHQuuwC7C5Y-ZqmRa2ZklPsKatfoo4RNOZPypyQuRW_VKwUM0b7BwJQJm_z5ck6oW95Wjs3I1RoIK4OK_5fPQFsw-ZxSvjstUKMGQ7EVpGHGuHxJyBgUvk_IFC_MJwVMPLdwykjJJXaKPh6D3DM4nHiB63BE7tlZE1fMC6Xmbbd2OGT2o6z4wQBvNsHcRFLcnQRu0WAFyFIXA50Le02kDnFHdEhAz6baCLQjUywFMfU9RIzwXk7UA"
              alt="Map"
              fill
              className={styles.mapImg}
            />
            <div className={styles.mapOverlay}></div>
          </div>
        </aside>
      </div>
    </main>
  );
}
