export type SiteLocale = 'en' | 'pt-BR';

export interface LocalizedText {
  en: string;
  'pt-BR': string;
}

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  external?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: LocalizedText;
  stack: string[];
  status: LocalizedText;
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: 'takeode',
    title: 'Takeode',
    description: {
      en: 'Software studio and digital product development where I work as Co-founder and CTO, building web platforms and mobile apps.',
      'pt-BR':
        'Estúdio de software e desenvolvimento de produtos digitais onde atuo como cofundador e CTO, criando plataformas web e aplicativos mobile.',
    },
    stack: ['Expo', 'React Native', 'Supabase', 'TypeScript', 'Next.js'],
    status: {
      en: 'Active',
      'pt-BR': 'Ativo',
    },
    links: [
      {
        label: {
          en: 'Visit website',
          'pt-BR': 'Visitar site',
        },
        href: 'https://takeode.com',
        external: true,
      },
    ],
  },
  {
    id: 'homelab',
    title: 'Self-Hosted Homelab',
    description: {
      en: 'Personal Mini PC server running containerized stacks with Traefik TLS, Tailscale mesh VPN, Cloudflare Tunnel, Prometheus, Grafana, Gitea, Vaultwarden, Pi-hole, and Ollama.',
      'pt-BR':
        'Servidor pessoal em Mini PC rodando stacks Docker com Traefik TLS, VPN Tailscale, Cloudflare Tunnel, Prometheus, Grafana, Gitea, Vaultwarden, Pi-hole e Ollama.',
    },
    stack: [
      'Docker',
      'Linux',
      'Traefik',
      'Tailscale',
      'Cloudflare Tunnel',
      'Prometheus',
      'Grafana',
      'Ollama',
    ],
    status: {
      en: 'Active',
      'pt-BR': 'Ativo',
    },
    links: [
      {
        label: {
          en: 'Read Homelab post',
          'pt-BR': 'Ler post do Homelab',
        },
        href: '/blog/homelab',
      },
    ],
  },
  {
    id: 'digital-garden',
    title: 'paulohfs.github.io & My Brain',
    description: {
      en: 'Bilingual personal website, blog, and digital garden powered by Docusaurus with 60+ study notes, KaTeX math rendering, and offline local search.',
      'pt-BR':
        'Site pessoal bilíngue, blog e jardim digital feito com Docusaurus contendo mais de 60 notas de estudo, suporte a KaTeX e busca local.',
    },
    stack: ['Docusaurus', 'React', 'TypeScript', 'KaTeX', 'GitHub Actions'],
    status: {
      en: 'Active',
      'pt-BR': 'Ativo',
    },
    links: [
      {
        label: {
          en: 'GitHub repo',
          'pt-BR': 'Repositório no GitHub',
        },
        href: 'https://github.com/PauloHFS/paulohfs.github.io',
        external: true,
      },
      {
        label: {
          en: 'Explore My Brain',
          'pt-BR': 'Explorar My Brain',
        },
        href: '/my-brain/what-i-am-learning',
      },
    ],
  },
  {
    id: 'lacina-etl',
    title: 'LACINA ETL & Data Transposition',
    description: {
      en: 'R&D work at LACINA/UFCG bridging C# backend services with PySpark and Parquet to execute large-scale data transposition workflows.',
      'pt-BR':
        'Projeto de P&D no LACINA/UFCG integrando serviços backend em C# com PySpark e Parquet para processamento e transposição de dados em larga escala.',
    },
    stack: ['C#', 'Python', 'PySpark', 'Parquet', 'Pandas', 'Polars'],
    status: {
      en: 'R&D',
      'pt-BR': 'P&D',
    },
    links: [
      {
        label: {
          en: 'Read Dev Log 1',
          'pt-BR': 'Ler Dev Log 1',
        },
        href: '/blog/dev-log-1',
      },
    ],
  },
  {
    id: 'local-rag',
    title: 'Local RAG with Homelab & Ollama',
    description: {
      en: 'Experimental Retrieval-Augmented Generation pipeline built on my homelab using Jupyter, LangChain, vector databases, and local LLMs on Ollama.',
      'pt-BR':
        'Pipeline experimental de RAG rodando no homelab com Jupyter, LangChain, bancos vetoriais e modelos LLM locais via Ollama.',
    },
    stack: ['Python', 'Jupyter', 'LangChain', 'Ollama'],
    status: {
      en: 'Experiment',
      'pt-BR': 'Experimento',
    },
    links: [
      {
        label: {
          en: 'Read Dev Log 1',
          'pt-BR': 'Ler Dev Log 1',
        },
        href: '/blog/dev-log-1',
      },
    ],
  },
  {
    id: 'github-repositories',
    title: 'Open Source & Academic Repositories',
    description: {
      en: 'Collection of repositories on GitHub covering browser extensions, Prolog academic systems, Linux driver studies, and algorithm practice.',
      'pt-BR':
        'Conjunto de repositórios no GitHub incluindo extensões de navegador, sistemas acadêmicos em Prolog, estudos de drivers Linux e prática de algoritmos.',
    },
    stack: ['JavaScript', 'TypeScript', 'Python', 'C', 'Prolog'],
    status: {
      en: 'Ongoing',
      'pt-BR': 'Contínuo',
    },
    links: [
      {
        label: {
          en: 'Browse GitHub',
          'pt-BR': 'Ver no GitHub',
        },
        href: 'https://github.com/PauloHFS?tab=repositories',
        external: true,
      },
    ],
  },
];
