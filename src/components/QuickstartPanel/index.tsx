import {useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Platform = 'linux' | 'windows';

const PLATFORMS: {id: Platform; label: string}[] = [
  {id: 'linux', label: 'Linux'},
  {id: 'windows', label: 'Windows'},
];

function CommandUrl({url}: {url: string}): ReactNode {
  return <span className="cmd-url">{url}</span>;
}

/**
 * Upstream Docker quickstart panel (Doop "Quickstart Panel"): Linux and
 * Windows tabs, exact upstream commands.
 */
export default function QuickstartPanel(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const composeUrl = `${siteConfig.url}${siteConfig.baseUrl}install/docker-compose.yml`;
  const [selected, setSelected] = useState<Platform>('linux');
  const tabRefs = useRef<Record<Platform, HTMLButtonElement | null>>({
    linux: null,
    windows: null,
  });

  const selectPlatform = (platform: Platform) => {
    setSelected(platform);
    tabRefs.current[platform]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = PLATFORMS.findIndex((platform) => platform.id === selected);
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        selectPlatform(PLATFORMS[(index - 1 + PLATFORMS.length) % PLATFORMS.length].id);
        break;
      case 'ArrowRight':
        event.preventDefault();
        selectPlatform(PLATFORMS[(index + 1) % PLATFORMS.length].id);
        break;
      case 'Home':
        event.preventDefault();
        selectPlatform(PLATFORMS[0].id);
        break;
      case 'End':
        event.preventDefault();
        selectPlatform(PLATFORMS[PLATFORMS.length - 1].id);
        break;
      default:
        break;
    }
  };

  return (
    <section className="terminal" aria-label="Docker quickstart">
      <div className="terminal-tabs">
        <div className="terminal-tablist" role="tablist" aria-label="Platform">
        {PLATFORMS.map((platform) => {
          const active = platform.id === selected;
          return (
            <button
              key={platform.id}
              ref={(node) => {
                tabRefs.current[platform.id] = node;
              }}
              type="button"
              role="tab"
              id={`quickstart-tab-${platform.id}`}
              aria-selected={active}
              aria-controls={`quickstart-panel-${platform.id}`}
              tabIndex={active ? 0 : -1}
              className="platform"
              onClick={() => setSelected(platform.id)}
              onKeyDown={onTabKeyDown}>
              {platform.label}
            </button>
          );
        })}
        </div>
        <span className="terminal-label">Docker setup</span>
      </div>
      <div
        className="terminal-panel"
        role="tabpanel"
        id="quickstart-panel-linux"
        aria-labelledby="quickstart-tab-linux"
        tabIndex={0}
        hidden={selected !== 'linux'}>
        <pre>
          <code>{'curl -o docker-compose.yml '}
            <CommandUrl url={composeUrl} />
            {'\ndocker compose up -d\ndocker compose --profile build run --rm client fetch\ndocker compose --profile build run --rm client build'}
          </code>
        </pre>
      </div>
      <div
        className="terminal-panel"
        role="tabpanel"
        id="quickstart-panel-windows"
        aria-labelledby="quickstart-tab-windows"
        tabIndex={0}
        hidden={selected !== 'windows'}>
        <pre>
          <code>{'winget install -e --id Docker.DockerDesktop\nInvoke-WebRequest -UseBasicParsing -Uri '}
            <CommandUrl url={composeUrl} />
            {' -OutFile docker-compose.yml\ndocker compose up -d\ndocker compose --profile build run --rm client fetch\ndocker compose --profile build run --rm client windows'}
          </code>
        </pre>
      </div>
    </section>
  );
}
