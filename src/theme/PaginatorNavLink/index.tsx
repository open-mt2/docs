import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

type Props = {
  permalink: string;
  title: string;
  subLabel?: string;
  isNext?: boolean;
};

/** Previous/next pager card (Doop "Doc Pager"). */
export default function PaginatorNavLink({
  permalink,
  title,
  subLabel,
  isNext,
}: Props): ReactNode {
  return (
    <Link className="pager" data-direction={isNext ? 'next' : 'previous'} to={permalink}>
      <div>
        {subLabel && <div className="pagelabel">{subLabel}</div>}
        <div className="pagetitle">{title}</div>
      </div>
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
    </Link>
  );
}
