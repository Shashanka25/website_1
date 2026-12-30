import Image from 'next/image';
import Link from 'next/link';
import { categories, projects } from '@/lib/projects';
import styles from './page.module.css';

const cards = [styles.projectCard1, styles.projectCard2, styles.projectCard3, styles.projectCard4];
const heights = [styles.img1, styles.img2, styles.img3, styles.img4];

type Props = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function Portfolio({ searchParams }: Props) {
  const { category } = await searchParams;
  const active = categories.find((name) => name.toLowerCase() === category);
  const shown = active ? projects.filter((project) => project.category === active) : projects;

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
      <nav className={styles.filterBar} aria-label="Filter projects">
        <div className={styles.filterList}>
          {['All', ...categories].map((name) => {
            const current = name === (active ?? 'All');
            return (
              <Link
                key={name}
                href={name === 'All' ? '/portfolio' : `/portfolio?category=${name.toLowerCase()}`}
                scroll={false}
                aria-current={current ? 'true' : undefined}
                className={`${styles.filterBtn} ${current ? styles.filterBtnActive : ''} label-sm`}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Project Grid */}
      <section className={styles.projects}>
        <div className={styles.projectGrid}>
          {shown.map((project, i) => (
            <article key={project.title} className={`${styles.projectCard} ${cards[i % 4]}`}>
              <div className={`${styles.imageContainer} ${heights[i % 4]} parallax`}>
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className={styles.projectImg}
                />
              </div>
              <h2 className={`${styles.projectTitle} headline-md`}>{project.title}</h2>
              <p className={`${styles.projectCategory} label-sm`}>
                {project.category} — {project.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.cta}>
        <div className={`${styles.ctaContainer} reveal`}>
          <h2 className={`${styles.ctaTitle} display-lg`}>Ready to realize your vision?</h2>
          <p className={`${styles.ctaDesc} body-lg`}>
            Let us shape the future of your space with unparalleled precision and design integrity.
          </p>
          <Link href="/contact" className={`${styles.ctaBtn} label-sm uppercase tracking-widest`}>
            Contact The Studio
          </Link>
        </div>
      </section>
    </>
  );
}
