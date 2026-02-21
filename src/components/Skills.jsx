import { useReveal } from '../hooks/useReveal';

export default function Skills({ items }) {
  const ref = useReveal({ stagger: 40 });

  if (!items?.length) return null;

  const unique = [...new Map(items.map((s) => [s.name.toLowerCase(), s])).values()];

  return (
    <section id="skills" className="section-padding">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">Skills</p>
        <h2 className="reveal section-heading">What I Work With</h2>

        <div className="reveal flex flex-wrap gap-3">
          {unique.map((skill) => (
            <span
              key={skill.name}
              className="px-4 py-2 rounded-xl text-sm font-medium
                bg-white dark:bg-surface-800/70
                border border-surface-200/80 dark:border-surface-700/50
                text-surface-700 dark:text-surface-300
                hover:border-accent-400 dark:hover:border-accent-500
                hover:text-accent-600 dark:hover:text-accent-400
                hover:shadow-md hover:shadow-accent-500/10
                hover:-translate-y-0.5
                transition-all duration-200 cursor-default select-none"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
