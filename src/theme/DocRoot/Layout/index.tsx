import type {ReactNode} from 'react';
import {useActivePlugin, useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import DocShell from '@site/src/components/DocShell';
import {PROJECT_LABELS} from '@site/src/config/navigation';

/**
 * Documentation root layout swizzle: renders the shared documentation shell
 * (Doop "Documentation Layout") around the article, with the sidebar generated
 * by Docusaurus for the current documentation instance.
 */
export default function DocRootLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const sidebar = useDocsSidebar();
  const activePlugin = useActivePlugin();
  const pluginId = activePlugin?.pluginId ?? 'default';
  const label = pluginId === 'default' ? 'Guide' : PROJECT_LABELS[pluginId] ?? pluginId;

  return (
    <DocShell sidebar={sidebar ? {label, items: sidebar.items} : null}>
      {children}
    </DocShell>
  );
}
