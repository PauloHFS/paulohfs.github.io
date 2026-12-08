import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

import styles from './about-me.module.css';

interface ExperienceItem {
  title: string;
  subtitle: ReactNode;
  description: ReactNode;
}

interface StackGroup {
  id: string;
  title: ReactNode;
  items: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    title: 'Takeode',
    subtitle: (
      <Translate id="about.exp.takeode.subtitle">
        Co-founder &amp; CTO
      </Translate>
    ),
    description: (
      <Translate id="about.exp.takeode.description">
        Leading architecture and product development for web and mobile
        applications using Expo, React Native, Supabase, TypeScript, and SEO.
      </Translate>
    ),
  },
  {
    title: 'LACINA / UFCG',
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
  },
  {
    title: 'Homelab & My Brain',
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
  },
];

const STACK_GROUPS: StackGroup[] = [
  {
    id: 'backend',
    title: (
      <Translate id="about.stack.backend">Languages &amp; Backend</Translate>
    ),
    items: ['TypeScript', 'Node.js', 'Python', 'C#', 'PHP', 'SQL'],
  },
  {
    id: 'frontend',
    title: (
      <Translate id="about.stack.frontend">Frontend &amp; Mobile</Translate>
    ),
    items: ['React', 'React Native / Expo', 'Next.js', 'Supabase'],
  },
  {
    id: 'data',
    title: <Translate id="about.stack.data">Data &amp; AI</Translate>,
    items: [
      'PySpark',
      'Pandas',
      'Polars',
      'Parquet',
      'Jupyter',
      'Ollama / LangChain',
    ],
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
          'About Paulo Hernane Fontes e Silva — Software Engineer, Co-founder & CTO at Takeode, Computer Science at UFCG.',
      })}
    >
      <main className={styles.container}>
        <header className={styles.header}>
          <img
            className={styles.avatar}
            src="https://github.com/PauloHFS.png"
            alt="Paulo Hernane"
            width={120}
            height={120}
          />
          <div>
            <h1 className={styles.name}>Paulo Hernane Fontes e Silva</h1>
            <p className={styles.role}>
              <Translate id="about.header.role">
                Software Engineer · Co-founder &amp; CTO @ Takeode
              </Translate>
            </p>
            <p className={styles.intro}>
              <Translate id="about.header.intro">
                Software engineer based in Campina Grande, Paraíba, Brazil.
                Computer Science student at UFCG with R&amp;D experience at
                LACINA/UFCG, building web and mobile products at Takeode while
                experimenting with data engineering and self-hosted
                infrastructure.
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
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardSubtitle}>{item.subtitle}</p>
                <p className={styles.cardText}>{item.description}</p>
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
            </a>
            <a
              className="button button--secondary"
              href="https://www.linkedin.com/in/paulohernane/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="button button--secondary"
              href="https://x.com/paulo_hfs"
              target="_blank"
              rel="noopener noreferrer"
            >
              X (@paulo_hfs)
            </a>
            <Link className="button button--outline button--primary" to="/projects">
              <Translate id="about.connect.projects">View Projects</Translate>
            </Link>
            <Link className="button button--outline button--primary" to="/blog">
              <Translate id="about.connect.blog">Read the Blog</Translate>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
