import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

import styles from './about-me.module.css';

interface ExperienceItem {
  title: string;
  period: string;
  subtitle: ReactNode;
  description: ReactNode;
  linkTo: string;
  linkLabel: ReactNode;
}

interface StackGroup {
  id: string;
  title: ReactNode;
  items: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    title: 'LACINA / UFCG',
    period: '2024 — 2025',
    subtitle: (
      <Translate id="about.exp.lacina.subtitle">
        Software &amp; Data Engineering R&amp;D
      </Translate>
    ),
    description: (
      <Translate id="about.exp.lacina.description">
        Worked on ETL pipelines and large-scale data processing workflows,
        integrating C# backend services with PySpark and Parquet.
      </Translate>
    ),
    linkTo: '/blog/dev-log-1',
    linkLabel: (
      <Translate id="about.exp.lacina.link">Read Dev Log 1</Translate>
    ),
  },
  {
    title: 'Homelab & My Brain',
    period: 'Ongoing',
    subtitle: (
      <Translate id="about.exp.homelab.subtitle">
        Self-Hosted Lab &amp; Digital Garden
      </Translate>
    ),
    description: (
      <Translate id="about.exp.homelab.description">
        Maintaining a personal Mini PC server with Docker, Traefik, Tailscale,
        Cloudflare Tunnel, Prometheus, Grafana, and Ollama, alongside public
        study notes.
      </Translate>
    ),
    linkTo: '/blog/homelab',
    linkLabel: (
      <Translate id="about.exp.homelab.link">Read Homelab post</Translate>
    ),
  },
];

const STACK_GROUPS: StackGroup[] = [
  {
    id: 'data',
    title: <Translate id="about.stack.data">AI &amp; Data</Translate>,
    items: [
      'Ollama / LangChain',
      'RAG',
      'PySpark',
      'Pandas',
      'Polars',
      'Parquet',
      'Jupyter',
    ],
  },
  {
    id: 'backend',
    title: (
      <Translate id="about.stack.backend">Languages &amp; Backend</Translate>
    ),
    items: ['Python', 'TypeScript', 'Node.js', 'C#', 'PHP', 'SQL'],
  },
  {
    id: 'infra',
    title: <Translate id="about.stack.infra">Infra &amp; DevOps</Translate>,
    items: [
      'Linux',
      'Docker',
      'Traefik',
      'Tailscale',
      'Cloudflare Tunnel',
      'Prometheus',
      'Grafana',
      'GitHub Actions',
    ],
  },
  {
    id: 'frontend',
    title: (
      <Translate id="about.stack.frontend">Frontend &amp; Mobile</Translate>
    ),
    items: ['React', 'React Native / Expo', 'Next.js', 'Supabase'],
  },
];

export default function AboutMe(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'about.meta.title',
        message: 'About Me',
      })}
      description={translate({
        id: 'about.meta.description',
        message:
          'About Paulo Hernane Fontes e Silva — AI Engineer, Computer Science at UFCG.',
      })}
    >
      <main className={styles.container}>
        <header className={styles.header}>
          <img
            className={styles.avatar}
            src="https://github.com/PauloHFS.png"
            alt="Paulo Hernane"
            width={116}
            height={116}
            loading="eager"
            decoding="async"
          />
          <div>
            <h1 className={styles.name}>Paulo Hernane Fontes e Silva</h1>
            <p className={styles.role}>
              <Translate id="about.header.role">AI Engineer</Translate>
            </p>
            <p className={styles.intro}>
              <Translate id="about.header.intro">
                AI Engineer based in Brazil 🇧🇷, available for remote work.
                Computer Science student at UFCG with R&amp;D experience in
                large-scale data pipelines at LACINA/UFCG, building LLM-powered
                systems, RAG workflows, and self-hosted AI infrastructure.
              </Translate>
            </p>
          </div>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Translate id="about.experience.title">
              Experience &amp; Focus
            </Translate>
          </h2>
          <div className={styles.experienceGrid}>
            {EXPERIENCES.map(item => (
              <article key={item.title} className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <span className={styles.cardPeriod}>{item.period}</span>
                </div>
                <p className={styles.cardSubtitle}>{item.subtitle}</p>
                <p className={styles.cardText}>{item.description}</p>
                <Link className={styles.cardLink} to={item.linkTo}>
                  {item.linkLabel} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Translate id="about.stack.title">Tech Stack</Translate>
          </h2>
          <div className={styles.stackGrid}>
            {STACK_GROUPS.map(group => (
              <div key={group.id} className={styles.stackGroup}>
                <h3 className={styles.stackTitle}>{group.title}</h3>
                <div className={styles.chips}>
                  {group.items.map(tech => (
                    <span key={tech} className={styles.chip}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Translate id="about.connect.title">Connect</Translate>
          </h2>
          <div className={styles.connectList}>
            <a
              className="button button--primary"
              href="https://github.com/PauloHFS"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              className="button button--secondary"
              href="https://www.linkedin.com/in/paulohernane/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              className="button button--secondary"
              href="https://x.com/paulo_hfs"
              target="_blank"
              rel="noopener noreferrer"
            >
              X (@paulo_hfs)
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
