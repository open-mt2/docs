import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import QuickstartPanel from '@site/src/components/QuickstartPanel';
import {DOCKER_URL, GITHUB_URL} from '@site/src/config/navigation';

function ArrowIcon(): ReactNode {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function ActionButton({
  to,
  href,
  children,
  tone,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  tone?: 'outline';
}): ReactNode {
  const content = (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );
  if (href) {
    return (
      <a
        className="btn"
        href={href}
        data-tone={tone}
        target="_blank"
        rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link className="btn" to={to ?? '/'} data-tone={tone}>
      {content}
    </Link>
  );
}

type Project = {
  title: string;
  description: string;
  icon: ReactNode;
  repo?: string;
  action: ReactNode;
};

function LayersIcon(): ReactNode {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 21 7.5 12 12 3 7.5 12 3ZM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" />
    </svg>
  );
}

function PackageIcon(): ReactNode {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h18v12H3zM3 8 5.5 3h13L21 8M12 3v17" />
    </svg>
  );
}

function CubeIcon(): ReactNode {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />
    </svg>
  );
}

function TerminalIcon(): ReactNode {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4h18v16H3zM7 9l3 3-3 3M13 15h4" />
    </svg>
  );
}

function CodeIcon(): ReactNode {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
    </svg>
  );
}

function TreeIcon(): ReactNode {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3-5 7h3l-4 6h12l-4-6h3zM12 16v5" />
    </svg>
  );
}

const PROJECTS: Project[] = [
  {
    title: 'Client',
    description: 'Cross-platform OpenMT2 game layer with an open source stack.',
    icon: <LayersIcon />,
    repo: 'client',
    action: (
      <Link className="textlink" to="/client/">
        Explore docs
        <ArrowIcon />
      </Link>
    ),
  },
  {
    title: 'Devkit',
    description: 'Client development kit: Docker image, build and packaging scripts.',
    icon: <PackageIcon />,
    repo: 'devkit',
    action: (
      <Link className="textlink" to="/client/building">
        Explore docs
        <ArrowIcon />
      </Link>
    ),
  },
  {
    title: 'Neoeter',
    description: 'OpenMT2 core engine.',
    icon: <CubeIcon />,
    repo: 'neoeter',
    action: (
      <Link className="textlink" to="/neoeter/">
        Explore docs
        <ArrowIcon />
      </Link>
    ),
  },
  {
    title: 'Neoeter Python',
    description: 'CPython 2.7 host and Python bindings for the OpenMT2 client.',
    icon: <TerminalIcon />,
    repo: 'neoeter-python',
    action: (
      <Link className="textlink" to="/neoeter-python/">
        Explore docs
        <ArrowIcon />
      </Link>
    ),
  },
  {
    title: 'Neoeter CSharp',
    description: 'C# bindings for the OpenMT2 client and client-server packages.',
    icon: <CodeIcon />,
    action: (
      <span className="status">
        <span className="status-dot" aria-hidden="true" />
        <span>Planned</span>
      </span>
    ),
  },
  {
    title: 'SpeedTree BKR',
    description: 'SpeedTree Geometry Baker.',
    icon: <TreeIcon />,
    repo: 'speedtreebkr',
    action: (
      <a
        className="textlink"
        href="https://github.com/open-mt2/speedtreebkr"
        target="_blank"
        rel="noopener noreferrer">
        View repository
        <ArrowIcon />
      </a>
    ),
  },
];

function ProjectCard({title, description, icon, repo, action}: Project): ReactNode {
  return (
    <article className="project">
      <div className="project-head">
        <div className="project-icon">{icon}</div>
        {repo ? (
          <a
            className="navlink"
            href={`https://github.com/open-mt2/${repo}`}
            target="_blank"
            rel="noopener noreferrer">
            GitHub
          </a>
        ) : null}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="project-action">{action}</div>
    </article>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const heroArt = useBaseUrl('/img/hero-gate.webp');
  const heroLogo = useBaseUrl('/img/logo-wordmark.svg');

  return (
    <Layout
      title={`${siteConfig.title} documentation`}
      description="OpenMT2 develops a cross-platform client and engine using open-source code. The client builds for Linux and Windows and reaches the login flow. Server work is still in its early stages.">
      <header className="home-hero">
        <img
          src={heroArt}
          alt="Original concept art of a secluded mountain gate at twilight"
          className="home-hero-art"
          width={1536}
          height={1024}
        />
        <div className="home-hero-shade" />
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <img src={heroLogo} alt="OpenMT2" className="home-hero-logo" width={166} />
            <p className="home-eyebrow">Open source · Metin2 files</p>
            <h1 className="home-hero-title">
              Rebuilding the Metin2
              <br /> client and server
            </h1>
            <p className="home-hero-description">
              OpenMT2 develops a cross-platform client and engine using open-source code. The
              client builds for Linux and Windows and reaches the login flow. Server work is
              still in its early stages.
            </p>
            <div className="home-hero-actions">
              <ActionButton to="/guide/intro">Read the docs</ActionButton>
              <ActionButton href={GITHUB_URL} tone="outline">
                View on GitHub
              </ActionButton>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section id="set-up" className="home-section home-section--quickstart">
          <div className="home-wrap home-quick-layout">
            <div className="home-quick-copy">
              <p className="home-eyebrow">Quickstart</p>
              <h2 className="home-section-title">Build the client</h2>
              <p className="home-quick-text">
                Use Docker to fetch the sources and build the client. For a native build, follow
                the manual setup.
              </p>
              <div className="home-quick-link">
                <Link className="textlink" to="/client/building#manual-installation">
                  Manual installation
                  <ArrowIcon />
                </Link>
              </div>
            </div>
            <div>
              <QuickstartPanel />
              <p className="home-docker-note">
                <a href={DOCKER_URL} target="_blank" rel="noopener noreferrer">
                  Install Docker
                </a>{' '}
                before running these commands.
              </p>
            </div>
          </div>
        </section>
        <section id="projects" className="home-section home-section--projects">
          <div className="home-wrap">
            <div className="home-projects-head">
              <div>
                <h2 className="home-section-title">Explore the projects</h2>
                <p className="home-projects-lede">
                  Browse the source repositories and their documentation.
                </p>
              </div>
            </div>
            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
