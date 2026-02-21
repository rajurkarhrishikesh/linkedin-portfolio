import { useReveal } from '../hooks/useReveal';

function GraduationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent-500">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  );
}

export default function Education({ items }) {
  const ref = useReveal({ stagger: 120 });

  if (!items?.length) return null;

  return (
    <section id="education" className="section-padding">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">Education</p>
        <h2 className="reveal section-heading">Where I Studied</h2>

        <div className="max-w-3xl mx-auto space-y-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="reveal glass-card p-6 sm:p-8 hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.subtitle}
                    className="w-12 h-12 rounded-xl object-cover bg-surface-100 dark:bg-surface-800 flex-shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-accent-50 dark:bg-accent-900/30 flex items-center justify-center flex-shrink-0">
                    <GraduationIcon />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="font-semibold text-surface-900 dark:text-white text-lg">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-accent-600 dark:text-accent-400 font-medium text-sm mt-0.5">
                      {item.subtitle}
                    </p>
                  )}
                  {item.meta && (
                    <p className="text-sm text-surface-500 dark:text-surface-500 mt-1">
                      {item.meta}
                    </p>
                  )}
                  {item.description && (
                    <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed mt-3">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
