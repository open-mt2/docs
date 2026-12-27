import type {ReactNode} from 'react';
import SiteHeader from '@site/src/components/SiteHeader';

/** Header swizzle: the shared OpenMT2 header replaces the Infima navbar. */
export default function Navbar(): ReactNode {
  return <SiteHeader />;
}
