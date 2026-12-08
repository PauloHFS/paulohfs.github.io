import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

import styles from './index.module.css';

interface HighlightItem {
  title: ReactNode;
  description: ReactNode;
  cta: ReactNode;
  to: string;
}

const HIGHLIGHTS: HighlightItem[] = [
  {
    title: <Translate id="home.highlights.brain.title">My Brain</Translate>,
    description: (
      <Translate id="home.highlights.brain.description">
        Digital garden with 60+ technical study notes covering databases, Linux,
        concurrent programming, machine learning, math, and Godot.
      </Translate>
    ),
    cta: <Translate id="home.highlights.brain.cta">Browse notes →</Translate>,
    to: '/my-brain/what-i-am-learning',
  },
  {
    title: (
      <Translate id="home.highlights.blog.title">Blog &amp; Dev Logs</Translate>
    ),
    description: (
      <Translate id="home.highlights.blog.description">
        Weekly dev logs, engineering reflections, and deep dives into homelab
        infrastructure, data pipelines, and product building.
      </Translate>
    ),
    cta: <Translate id="home.highlights.blog.cta">Read posts →</Translate>,
    to: '/blog',
  },
  {
    title: <Translate id="home.highlights.projects.title">Projects</Translate>,
    description: (
      <Translate id="home.highlights.projects.description">
        Products, R&amp;D work, self-hosted experiments, and open-source
        repositories I have built and maintained over time.
      </Translate>
    ),
    cta: (
      <Translate id="home.highlights.projects.cta">View projects →</Translate>
    ),
    to: '/projects',
  },
];

function HomepageHeader(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={styles.heroContent}>
        <span className={styles.badge}>
          <Translate id="home.hero.badge">
            Software Engineer · Campina Grande, Brazil
          </Translate>
        </span>
        <h1 className={styles.title}>Paulo Hernane</h1>
        <p className={styles.tagline}>
          <Translate id="home.hero.tagline">
            Software Engineer · Co-founder &amp; CTO @ Takeode
          </Translate>
        </p>
        <p className={styles.bio}>
          <Translate id="home.hero.bio">
            I build web and mobile software products, data pipelines, and
            self-hosted infrastructure. Here I share my technical notes, dev
            logs, and projects.
          </Translate>
        </p>
        <div className={styles.actions}>
          <Link
            className="button button--primary button--lg"
            to="/my-brain/what-i-am-learning"
          >
            <Translate id="home.hero.cta.brain">Explore My Brain</Translate>
          </Link>
          <Link className="button button--secondary button--lg" to="/blog">
            <Translate id="home.hero.cta.blog">Read the Blog</Translate>
          </Link>
          <Link className="button button--outline button--primary button--lg" to="/projects">
            <Translate id="home.hero.cta.projects">Projects</Translate>
          </Link>
          <Link className="button button--link button--lg" to="/about-me">
            <Translate id="home.hero.cta.about">About Me</Translate>
          </Link>
        </div>
      </div>

      <div className={styles.avatarWrapper}>
        <img
          className={styles.avatar}
          src="https://github.com/PauloHFS.png"
          alt="Paulo Hernane"
          width={240}
          height={240}
        />
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      description={translate({
        id: 'home.meta.description',
        message:
          'Paulo Hernane — Software Engineer, Co-founder & CTO at Takeode. Technical notes, dev logs, and projects.',
      })}
    >
      <HomepageHeader />
      <main className={styles.main}>
        <section className={styles.highlightsGrid}>
          {HIGHLIGHTS.map(item => (
            <Link key={item.to} to={item.to} className={styles.card}>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <p className={styles.cardDescription}>{item.description}</p>
              <span className={styles.cardCta}>{item.cta}</span>
            </Link>
          ))}
        </section>

        <section className={styles.socialRow}>
          <span className={styles.socialLabel}>
            <Translate id="home.social.label">Find me on:</Translate>
          </span>
          <a
            className={styles.socialLink}
            href="https://github.com/PauloHFS"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className={styles.socialLink}
            href="https://www.linkedin.com/in/paulohernane/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className={styles.socialLink}
            href="https://x.com/paulo_hfs"
            target="_blank"
            rel="noopener noreferrer"
          >
            X (@paulo_hfs)
          </a>
        </section>
      </main>
    </Layout>
  );
}
