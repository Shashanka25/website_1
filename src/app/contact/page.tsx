import Image from 'next/image';
import InquiryForm from '@/components/InquiryForm';
import { photo } from '@/lib/photos';
import styles from './page.module.css';

export default function Contact() {
  return (
    <div className={styles.contact}>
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
          <InquiryForm className={styles.form}>
            <div className={styles.formRow}>
              {/* Input Group: Name */}
              <div className={styles.inputGroup}>
                <label className={`${styles.label} label-sm`} htmlFor="name">Name</label>
                <input className={`${styles.inputMinimal} body-md`} id="name" name="name" autoComplete="name" required placeholder="Jane Doe" type="text" />
              </div>
              {/* Input Group: Email */}
              <div className={styles.inputGroup}>
                <label className={`${styles.label} label-sm`} htmlFor="email">Email</label>
                <input className={`${styles.inputMinimal} body-md`} id="email" name="email" autoComplete="email" required placeholder="jane@example.com" type="email" />
              </div>
            </div>

            {/* Input Group: Project Type */}
            <div className={styles.inputGroup}>
              <label className={`${styles.label} label-sm`} htmlFor="project-type">Project Type</label>
              <select className={`${styles.inputMinimal} ${styles.selectMinimal} body-md`} id="project-type" name="project-type" required defaultValue="">
                <option disabled value="">Select an option</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="cultural">Cultural / Institutional</option>
                <option value="other">Other Inquiry</option>
              </select>
              <div className={styles.selectIcon}>
                <span className="material-symbols-outlined" aria-hidden="true">expand_more</span>
              </div>
            </div>

            {/* Input Group: Message */}
            <div className={styles.inputGroup}>
              <label className={`${styles.label} label-sm`} htmlFor="message">Message</label>
              <textarea className={`${styles.inputMinimal} ${styles.textareaMinimal} body-md`} id="message" name="message" required placeholder="Tell us about your vision..." rows={4}></textarea>
            </div>

            {/* Submit Button */}
            <div>
              <button className={`${styles.submitBtn} label-sm uppercase`} type="submit">
                Submit Inquiry
              </button>
            </div>
          </InquiryForm>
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

          {/* City photo */}
          <div className={`${styles.mapWrapper} ${styles.ghostBorder}`}>
            <Image 
              src={photo('1534430480872-3498386e7856')}
              alt="The New York skyline"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className={styles.mapImg}
            />
            <div className={styles.mapOverlay}></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
