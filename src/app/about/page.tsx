import Image from 'next/image';
import styles from './page.module.css';

export default function About() {
  return (
    <>
      {/* Hero: The Studio */}
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCol}>
            <h1 className={`${styles.heroTitle} display-lg`}>The Studio</h1>
            <p className={`${styles.heroDesc} body-lg`}>
              Founded on the principles of spatial rhythm and structural integrity, Lumina Architecture is a contemporary design studio dedicated to creating environments that inspire calm, confidence, and quiet luxury. We believe in the power of restraint, utilizing light and negative space as deliberate design elements to craft architecture that transcends mere utility.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className={styles.vision}>
        <div className={styles.visionGrid}>
          <div className={styles.visionBox}>
            <h2 className={`${styles.visionTag} label-sm`}>Our Vision</h2>
            <p className={`${styles.visionText} headline-md`}>
              To redefine modern living through an unwavering commitment to high-end minimalism, creating spaces that act as a gallery for the lives lived within them.
            </p>
          </div>
          <div className={styles.visionBox}>
            <h2 className={`${styles.visionTag} label-sm`}>Our Mission</h2>
            <p className={`${styles.missionText} body-md`}>
              We collaborate intimately with high-net-worth clients and visionary developers to translate complex programmatic needs into rigorous, grid-based logic. Our mission is to deliver architectural excellence that balances technical precision with profound aesthetic restraint, ensuring every project is a testament to quality and longevity.
            </p>
          </div>
        </div>
      </section>

      {/* Image Break */}
      <section className={styles.imageBreak}>
        <div className={styles.imgBreakContainer}>
          <Image 
            src="https://lh3.googleusercontent.com/aida/AP1WRLt0mOejbVijWWFqNEDL29u6SKnKESyUfD1cWZZ8V3rrHHxq6eDWIGSnbcJea8mS2NMBq0UkNPCg2KcF721uE4odfNrB5K31pHLqggKb9azUvKecv3sKn-I5P7sWDaIpzC0c_UijSkvH01b4mNRFZywSHxFABVu-E0Sgu7ZuIKFTCV1cR4U4__SLrbjjx_lnNcgo3hIV8x5grvwoV6suoljTD6dga4-egN-ouqSy0j5bD7p87-AlhsqPVQ"
            alt="Studio Interior"
            fill
            className={styles.imgBreakImg}
          />
        </div>
      </section>

      {/* The Team */}
      <section className={styles.team}>
        <h2 className={`${styles.teamHeader} headline-lg`}>The Team</h2>
        <div className={styles.teamGrid}>
          <div className={styles.teamMember1}>
            <div className={styles.teamImgContainer}>
              <Image 
                src="https://lh3.googleusercontent.com/aida/AP1WRLsPYjutGG0v1CoyX7Dz5AB1gj3nOlFLZ6DimupQd4AVwoS1B3-OnXz-M49Ojm9IAaol-YVGxItd6c7V95v1GxTr1IHTNFZcsTYWGDfepVfPEfpAEpmIAi_RTcZOmlBnplLm5OionrDeazBjnhVyJHNB_UD3qvi496OwXUvevo7selGSptDQSN3Taa_cs8wQsoREVayV3MWSuq5v10Ze9Row00HRa-pbhHtZu84Hrzos30SfHfA-AoZYrQ"
                alt="Principal Architect"
                fill
                className={styles.teamImg}
              />
            </div>
            <h3 className={`${styles.teamName} headline-md`}>Eleanor Vance</h3>
            <span className={`${styles.teamRole} label-sm`}>Principal Architect</span>
            <p className={`${styles.teamDesc} body-md`}>
              With over two decades of experience designing high-end residential and commercial spaces, Eleanor brings a rigorous analytical approach to every project. Her philosophy centers on the integration of form and environment.
            </p>
          </div>
          <div className={styles.teamMember2}>
            <div className={styles.teamImgContainer}>
              <Image 
                src="https://lh3.googleusercontent.com/aida/AP1WRLsRj1qCdd7S4GVkwRCPFRTq2s_ojJ7Vfp2cbz_uLgD3PIf1GNif0juMnFWP3cnBjOk9ebfIfRmrlje4bBqDXpFAx5E9rqhtueuBlv7T42VHvwkRzNBADi_Z72oZDaWSiTkS86z9BQoHLc-U4dLkO8sZ5L-FsrJFBIKI95X8oN3FHblmCNUw71NvWaoCxvOvStk2iFpnyP-HX0UYgepP3sjsU1GZoh8vxqB2l158oaQzJ3XZVKAah3LaZA"
                alt="Lead Designer"
                fill
                className={styles.teamImg}
              />
            </div>
            <h3 className={`${styles.teamName} headline-md`}>Julian Thorne</h3>
            <span className={`${styles.teamRole} label-sm`}>Lead Designer</span>
            <p className={`${styles.teamDesc} body-md`}>
              Julian is the creative force behind Lumina's signature aesthetic. His keen eye for detail and mastery of spatial proportion ensures that every interior environment feels intuitively balanced and effortlessly luxurious.
            </p>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className={styles.process}>
        <div className={styles.processInner}>
          <h2 className={`${styles.processTitle} display-lg`}>Our Process</h2>
          <div className={styles.processGrid}>
            <div className={styles.processLine}></div>
            
            <div className={styles.processStep}>
              <div className={styles.processDot}></div>
              <div className={styles.processContent}>
                <span className={`${styles.processTag} label-sm`}>PHASE 01</span>
                <h3 className={`${styles.processStepTitle} headline-md`}>Consultation</h3>
                <p className={`${styles.processStepDesc} body-md`}>
                  We begin with a deep dive into your vision, requirements, and the specific nuances of the site. This foundational phase establishes the conceptual parameters and functional goals of the project.
                </p>
              </div>
            </div>

            <div className={styles.processStep}>
              <div className={`${styles.processDot} ${styles.processDotEmpty}`}></div>
              <div className={styles.processContent}>
                <span className={`${styles.processTag} label-sm`}>PHASE 02</span>
                <h3 className={`${styles.processStepTitle} headline-md`}>Concept</h3>
                <p className={`${styles.processStepDesc} body-md`}>
                  Iterative design exploration translates functional needs into a cohesive architectural language. We utilize physical models and precise digital renderings to refine spatial relationships and material palettes.
                </p>
              </div>
            </div>

            <div className={styles.processStep}>
              <div className={`${styles.processDot} ${styles.processDotEmpty}`}></div>
              <div className={styles.processContent}>
                <span className={`${styles.processTag} label-sm`}>PHASE 03</span>
                <h3 className={`${styles.processStepTitle} headline-md`}>Construction</h3>
                <p className={`${styles.processStepDesc} body-md`}>
                  Rigorous technical documentation and close collaboration with master builders ensure the design intent is flawlessly executed. We maintain oversight to guarantee the highest standards of craftsmanship.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
