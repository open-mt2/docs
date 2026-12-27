import type {ReactNode} from 'react';
import SiteFooter from '@site/src/components/SiteFooter';

/** Footer swizzle: the shared OpenMT2 footer replaces the Infima footer. */
export default function Footer(): ReactNode {
  return <SiteFooter />;
}
