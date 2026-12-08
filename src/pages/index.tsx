import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

import { PROJECTS, type Project, type SiteLocale } from '../data/projects';
import styles from './index.module.css';

const FEATURED_IDS = ['local-rag', 'lacina-etl', 'homelab'] as const;

const FEATURED_PROJECTS: Project[] = FEATURED_IDS.map(id =>
  PROJECTS.find(project => project.id === id),
).filter((project): project is Project => Boolean(project));

function getStatusClass(statusEn: string): string {
  switch (statusEn) {
    case 'Active':
      return styles.statusActive;
    case 'R&D':
      return styles.statusRd;
    case 'Experiment':
      return styles.statusExperiment;
    default:
      return styles.statusOngoing;
  }
}

function HomepageHeader(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>Paulo Hernane</h1>
        <p className={styles.tagline}>
          <Translate id="home.hero.tagline">
            AI Engineer · Brazil 🇧🇷 · Remote
          </Translate>
        </p>
        <p className={styles.bio}>
          <Translate id="home.hero.bio">
            I build LLM-powered applications, RAG pipelines, data workflows, and
            self-hosted AI infrastructure. Here I share my technical notes, dev
            logs, and projects.
          </Translate>
        </p>
        <div className={styles.actions}>
          <Link className="button button--primary button--lg" to="/projects">
            <Translate id="home.hero.cta.projects">Explore Projects</Translate>
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/about-me"
          >
            <Translate id="home.hero.cta.about">About Me</Translate>
          </Link>
        </div>
      </div>

      <div className={styles.avatarWrapper}>
        <img
          className={styles.avatar}
          src="https://github.com/PauloHFS.png"
          alt="Paulo Hernane"
          width={220}
          height={220}
          loading="eager"
          decoding="async"
        />
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const locale: SiteLocale = currentLocale === 'pt-BR' ? 'pt-BR' : 'en';

  return (
    <Layout
      description={translate({
        id: 'home.meta.description',
        message:
          'Paulo Hernane — AI Engineer. Technical notes, dev logs, and projects.',
      })}
    >
      <HomepageHeader />
      <main className={styles.main}>
        <section className={styles.section} aria-labelledby="featured-work">
          <div className={styles.sectionHeader}>
            <h2 id="featured-work" className={styles.sectionTitle}>
              <Translate id="home.featured.title">Selected Work</Translate>
            </h2>
            <Link className={styles.sectionLink} to="/projects">
              <Translate id="home.featured.viewAll">All projects</Translate>{' '}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.featuredGrid}>
            {FEATURED_PROJECTS.map(project => {
              const primaryLink = project.links[0];
              return (
                <article key={project.id} className={styles.projectCard}>
                  <div className={styles.projectHeader}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <span
                      className={`${styles.statusBadge} ${getStatusClass(
                        project.status.en,
                      )}`}
                    >
                      {project.status[locale]}
                    </span>
                  </div>
                  <p className={styles.projectDescription}>
                    {project.description[locale]}
                  </p>
                  <div className={styles.stackRow}>
                    {project.stack.slice(0, 4).map(tech => (
                      <span key={tech} className={styles.stackChip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  {primaryLink && (
                    <Link
                      className={styles.cardCta}
                      to={primaryLink.href}
                    >
                      {primaryLink.label[locale]}{' '}
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="garden-writing">
          <div className={styles.sectionHeader}>
            <h2 id="garden-writing" className={styles.sectionTitle}>
              <Translate id="home.explore.title">Notes &amp; Writing</Translate>
            </h2>
          </div>

          <div className={styles.exploreGrid}>
            <Link
              to="/my-brain/what-i-am-learning"
              className={styles.exploreCard}
            >
              <h3 className={styles.exploreTitle}>
                <Translate id="home.highlights.brain.title">My Brain</Translate>
              </h3>
              <p className={styles.exploreDescription}>
                <Translate id="home.highlights.brain.description">
                  Digital garden with 60+ technical study notes covering
                  databases, Linux, concurrent programming, machine learning,
                  math, and Godot.
                </Translate>
              </p>
              <span className={styles.cardCta}>
                <Translate id="home.highlights.brain.cta">
                  Browse notes
                </Translate>{' '}
                <span aria-hidden="true">→</span>
              </span>
            </Link>

            <Link to="/blog" className={styles.exploreCard}>
              <h3 className={styles.exploreTitle}>
                <Translate id="home.highlights.blog.title">
                  Blog &amp; Dev Logs
                </Translate>
              </h3>
              <p className={styles.exploreDescription}>
                <Translate id="home.highlights.blog.description">
                  Weekly dev logs, engineering reflections, and deep dives into
                  AI experiments, data pipelines, and self-hosted homelab
                  infrastructure.
                </Translate>
              </p>
              <span className={styles.cardCta}>
                <Translate id="home.highlights.blog.cta">Read posts</Translate>{' '}
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
