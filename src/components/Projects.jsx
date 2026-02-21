import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

function FolderIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent-500 shrink-0">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

const DESC_LIMIT = 120;

function ProjectCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const desc = item.description || '';
  const needsTruncate = desc.length > DESC_LIMIT;
  const displayDesc = expanded || !needsTruncate
    ? desc
    : desc.slice(0, DESC_LIMIT).replace(/\s+\S*$/, '') + '…';

  return (
    <div className="reveal glass-card p-5 sm:p-6 group hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300">
      <div className="flex items-start gap-3 mb-2">
        <FolderIcon />
        <h3 className="text-base font-semibold text-surface-900 dark:text-white group-hover:text-accent-500 dark:group-hover:text-accent-400 transition-colors leading-snug">
          {item.title}
        </h3>
      </div>

      {desc && (
        <div className="ml-9">
          <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
            {displayDesc}
          </p>
          {needsTruncate && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-1 text-xs font-medium text-accent-500 dark:text-accent-400 hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
            >
              {expanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function Projects({ items }) {
  const ref = useReveal({ stagger: 120 });

  if (!items?.length) return null;

  return (
    <section id="projects" className="section-padding bg-surface-50/50 dark:bg-surface-900/30">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">Projects</p>
        <h2 className="reveal section-heading">What I've Built</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <ProjectCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
