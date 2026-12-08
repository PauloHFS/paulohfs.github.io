import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import { useMemo, useState, type ReactNode } from 'react';

import { PROJECTS, type SiteLocale } from '../data/projects';
import styles from './projects.module.css';

const ALL_STACKS = Array.from(
  new Set(PROJECTS.flatMap(project => project.stack)),
).sort((a, b) => a.localeCompare(b));

export default function ProjectsPage(): ReactNode {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const locale: SiteLocale = currentLocale === 'pt-BR' ? 'pt-BR' : 'en';

  const [query, setQuery] = useState('');
  const [selectedStacks, setSelectedStacks] = useState<string[]>([]);

  const toggleStack = (tech: string) => {
    setSelectedStacks(prev =>
      prev.includes(tech) ? prev.filter(item => item !== tech) : [...prev, tech],
    );
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedStacks([]);
  };

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter(project => {
      const matchesStack =
        selectedStacks.length === 0 ||
        selectedStacks.every(tech => project.stack.includes(tech));

      if (!matchesStack) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        project.title,
        project.description[locale],
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [locale, query, selectedStacks]);

  const hasActiveFilters = query.trim().length > 0 || selectedStacks.length > 0;

  return (
    <Layout
      title={translate({
        id: 'projects.meta.title',
        message: 'Projects',
      })}
      description={translate({
        id: 'projects.meta.description',
        message:
          'Selected software, data engineering, homelab, and open-source projects by Paulo Hernane.',
      })}
    >
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            <Translate id="projects.title">Projects</Translate>
          </h1>
          <p className={styles.subtitle}>
            <Translate id="projects.subtitle">
              Products, R&amp;D work, self-hosted experiments, and open-source
              repositories.
            </Translate>
          </p>
        </header>

        <section
          className={styles.controls}
          aria-label={translate({
            id: 'projects.filters.ariaLabel',
            message: 'Project filters',
          })}
        >
          <div className={styles.searchRow}>
            <input
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder={translate({
                id: 'projects.search.placeholder',
                message: 'Search by project name, description, or stack...',
              })}
              aria-label={translate({
                id: 'projects.search.ariaLabel',
                message: 'Search projects',
              })}
            />
            {hasActiveFilters && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={resetFilters}
              >
                <Translate id="projects.filters.clear">Clear filters</Translate>
              </button>
            )}
          </div>

          <div className={styles.filterChips}>
            {ALL_STACKS.map(tech => {
              const isActive = selectedStacks.includes(tech);
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => toggleStack(tech)}
                  className={`${styles.filterChip} ${
                    isActive ? styles.filterChipActive : ''
                  }`}
                  aria-pressed={isActive}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </section>

        <p className={styles.resultsCount}>
          <Translate
            id="projects.results.count"
            values={{
              shown: filteredProjects.length,
              total: PROJECTS.length,
            }}
          >
            {'Showing {shown} of {total} projects'}
          </Translate>
        </p>

        {filteredProjects.length > 0 ? (
          <section className={styles.grid}>
            {filteredProjects.map(project => (
              <article key={project.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>{project.title}</h2>
                  <span className={styles.statusBadge}>
                    {project.status[locale]}
                  </span>
                </div>

                <p className={styles.cardDescription}>
                  {project.description[locale]}
                </p>

                <div className={styles.stackRow}>
                  {project.stack.map(tech => (
                    <span key={tech} className={styles.stackChip}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.linksRow}>
                  {project.links.map(link =>
                    link.external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        className={styles.projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label[locale]} ↗
                      </a>
                    ) : (
                      <Link
                        key={link.href}
                        to={link.href}
                        className={styles.projectLink}
                      >
                        {link.label[locale]} →
                      </Link>
                    ),
                  )}
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.emptyStateText}>
              <Translate id="projects.empty.message">
                No projects match your current search or stack filters.
              </Translate>
            </p>
            <button
              type="button"
              className="button button--primary"
              onClick={resetFilters}
            >
              <Translate id="projects.empty.reset">Reset filters</Translate>
            </button>
          </div>
        )}
      </main>
    </Layout>
  );
}
