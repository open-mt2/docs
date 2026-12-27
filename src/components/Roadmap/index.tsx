import type {ReactNode} from 'react';

export type RoadmapStatus = 'done' | 'active' | 'planned';

export type RoadmapItem = {
  title: string;
  status: RoadmapStatus;
  area: string;
  description?: string;
};

const STATUS_LABELS: Record<RoadmapStatus, string> = {
  done: 'Done',
  active: 'In progress',
  planned: 'Planned',
};

function countByStatus(status: RoadmapStatus, items: RoadmapItem[]): number {
  return items.filter((item) => item.status === status).length;
}

/** Roadmap summary (Doop "Roadmap Summary"): counts derived from the milestone list. */
export function RoadmapSummary({items}: {items: RoadmapItem[]}): ReactNode {
  return (
    <div className="roadsummary">
      <div>
        <strong>{countByStatus('done', items)}</strong>
        <span>Done</span>
      </div>
      <div>
        <strong>{countByStatus('active', items)}</strong>
        <span>In progress</span>
      </div>
      <div>
        <strong>{countByStatus('planned', items)}</strong>
        <span>Planned</span>
      </div>
    </div>
  );
}

/** One milestone row (Doop "Roadmap Row"): status, title, description and area. */
export function RoadmapRow({
  title,
  description,
  area,
  status,
}: RoadmapItem): ReactNode {
  return (
    <article className="roadrow" data-status={status}>
      <div className="roadstate">
        <span className="dot" aria-hidden="true" />
        <span>{STATUS_LABELS[status]}</span>
      </div>
      <div>
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
      </div>
      <span className="roadarea">{area}</span>
    </article>
  );
}

/** Milestones for one status, in source order. */
export function RoadmapList({
  status,
  items,
}: {
  status: RoadmapStatus;
  items: RoadmapItem[];
}): ReactNode {
  return (
    <>
      {items
        .filter((item) => item.status === status)
        .map((item) => (
          <RoadmapRow key={item.title} {...item} />
        ))}
    </>
  );
}

/** Full roadmap: summary followed by the three status sections. */
export default function Roadmap({items}: {items: RoadmapItem[]}): ReactNode {
  const sections: {id: string; label: string; status: RoadmapStatus}[] = [
    {id: 'active', label: 'In progress', status: 'active'},
    {id: 'done', label: 'Completed', status: 'done'},
    {id: 'planned', label: 'Planned', status: 'planned'},
  ];
  return (
    <div className="roadmap">
      <RoadmapSummary items={items} />
      {sections.map((section) => (
        <section key={section.id}>
          <h2 id={section.id}>{section.label}</h2>
          <RoadmapList status={section.status} items={items} />
        </section>
      ))}
    </div>
  );
}
