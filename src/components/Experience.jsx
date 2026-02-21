import { useReveal } from '../hooks/useReveal';

function BriefcaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function CompanyLogo({ src, company }) {
  if (src) {
    return (
      <img
        src={src}
        alt={company}
        className="w-12 h-12 rounded-xl object-cover bg-surface-100 dark:bg-surface-800"
        loading="lazy"
      />
    );
  }

  const letter = company ? company[0].toUpperCase() : '?';
  return (
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/50 dark:to-accent-800/50 flex items-center justify-center text-accent-600 dark:text-accent-400 font-bold text-lg flex-shrink-0">
      {letter}
    </div>
  );
}

function ExperienceCard({ item, index }) {
  return (
    <div className="reveal relative pl-8 sm:pl-12 pb-12 last:pb-0 group">
      {/* Timeline line */}
      <div className="absolute left-0 sm:left-4 top-0 bottom-0 w-px bg-surface-200 dark:bg-surface-700 group-last:bg-gradient-to-b group-last:from-surface-200 group-last:dark:from-surface-700 group-last:to-transparent" />

      {/* Timeline dot */}
      <div className="absolute left-[-4px] sm:left-[12px] top-1.5 w-[9px] h-[9px] rounded-full border-2 border-accent-500 bg-white dark:bg-surface-950 z-10" />

      <div className="glass-card p-6 sm:p-8 hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300 hover:-translate-y-0.5">
        <div className="flex items-start gap-4 mb-4">
          <CompanyLogo src={item.companyLogo} company={item.company} />
          <div className="min-w-0">
            <h3 className="font-semibold text-surface-900 dark:text-white text-lg">
              {item.company}
            </h3>
          </div>
        </div>

        <div className="space-y-6">
          {item.roles.map((role, ri) => (
            <div key={ri} className={ri > 0 ? 'pt-4 border-t border-surface-100 dark:border-surface-700/50' : ''}>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <BriefcaseIcon />
                <h4 className="font-medium text-surface-800 dark:text-surface-200">
                  {role.title}
                </h4>
              </div>
              <p className="text-sm text-surface-500 dark:text-surface-500 mb-1">
                {role.dateRange}
                {role.location && <span className="ml-2">· {role.location}</span>}
              </p>
              {role.description && (
                <p className="text-surface-600 dark:text-surface-400 leading-relaxed text-sm mt-2">
                  {role.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience({ items }) {
  const ref = useReveal({ stagger: 150 });

  if (!items?.length) return null;

  return (
    <section id="experience" className="section-padding bg-surface-50/50 dark:bg-surface-900/30">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">Experience</p>
        <h2 className="reveal section-heading">Where I've Worked</h2>

        <div className="max-w-3xl mx-auto">
          {items.map((item, i) => (
            <ExperienceCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
