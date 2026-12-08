import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import { useMemo, type ReactNode } from 'react';

import { PROJECTS, type SiteLocale } from '../data/projects';
import styles from './projects.module.css';

type CategoryId = 'all' | 'ai-data' | 'infra' | 'web-oss';

const PROJECT_CATEGORIES: Record<string, Exclude<CategoryId, 'all'>[]> = {
  'local-rag': ['ai-data', 'infra'],
  'lacina-etl': ['ai-data'],
  homelab: ['infra'],
  'digital-garden': ['web-oss'],
  'github-repositories': ['web-oss'],
};

const CATEGORIES: Array<{ id: CategoryId; label: ReactNode }> = [
  {
    id: 'all',
    label: <Translate id="projects.category.all">All</Translate>,
  },
  {
    id: 'ai-data',
    label: <Translate id="projects.category.aiData">AI &amp; Data</Translate>,
  },
  {
    id: 'infra',
    label: (
      <Translate id="projects.category.infra">Infra &amp; Homelab</Translate>
    ),
  },
  {
    id: 'web-oss',
    label: <Translate id="projects.category.webOss">Web &amp; OSS</Translate>,
  },
];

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

function isValidCategory(value: string | null): value is CategoryId {
  return (
    value === 'all' ||
    value === 'ai-data' ||
    value === 'infra' ||
    value === 'web-oss'
  );
}

export default function ProjectsPage(): ReactNode {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const locale: SiteLocale = currentLocale === 'pt-BR' ? 'pt-BR' : 'en';

  const location = useLocation();
  const history = useHistory();

  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );
  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('category');
  const activeCategory: CategoryId = isValidCategory(rawCategory)
    ? rawCategory
    : 'all';

  const updateParams = (nextQuery: string, nextCategory: CategoryId) => {
    const params = new URLSearchParams();
    if (nextQuery.trim().length > 0) {
      params.set('q', nextQuery);
    }
    if (nextCategory !== 'all') {
      params.set('category', nextCategory);
    }
    const search = params.toString();
    history.replace({
      pathname: location.pathname,
      search: search ? `?${search}` : '',
    });
  };

  const resetFilters = () => {
    updateParams('', 'all');
  };

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter(project => {
      if (activeCategory !== 'all') {
        const categories = PROJECT_CATEGORIES[project.id] ?? [];
        if (!categories.includes(activeCategory)) {
          return false;
        }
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
  }, [activeCategory, locale, query]);

  const hasActiveFilters = query.trim().length > 0 || activeCategory !== 'all';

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
              type="text"
              className={styles.searchInput}
              value={query}
              onChange={event =>
                updateParams(event.target.value, activeCategory)
              }
              onKeyDown={event => {
                if (event.key === 'Escape' && hasActiveFilters) {
                  resetFilters();
                }
              }}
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

          <div
            className={styles.filterChips}
            role="group"
            aria-label={translate({
              id: 'projects.category.ariaLabel',
              message: 'Filter by category',
            })}
          >
            {CATEGORIES.map(category => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => updateParams(query, category.id)}
                  className={`${styles.filterChip} ${
                    isActive ? styles.filterChipActive : ''
                  }`}
                  aria-pressed={isActive}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </section>

        <p className={styles.resultsCount} role="status" aria-live="polite">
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
                  <span
                    className={`${styles.statusBadge} ${getStatusClass(
                      project.status.en,
                    )}`}
                  >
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
                        {link.label[locale]}{' '}
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    ) : (
                      <Link
                        key={link.href}
                        to={link.href}
                        className={styles.projectLink}
                      >
                        {link.label[locale]}{' '}
                        <span aria-hidden="true">→</span>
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
                No projects match your current search or category filter.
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
