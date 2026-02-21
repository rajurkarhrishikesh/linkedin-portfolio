import { useReveal } from '../hooks/useReveal';

function BadgeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent-500">
      <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}

export default function Certifications({ items }) {
  const ref = useReveal({ stagger: 100 });

  if (!items?.length) return null;

  return (
    <section id="certifications" className="section-padding bg-surface-50/50 dark:bg-surface-900/30">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">Certifications</p>
        <h2 className="reveal section-heading">Credentials</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {items.map((item, i) => (
            <div
              key={i}
              className="reveal glass-card p-6 hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.subtitle}
                    className="w-10 h-10 rounded-lg object-cover bg-surface-100 dark:bg-surface-800 flex-shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-accent-50 dark:bg-accent-900/30 flex items-center justify-center flex-shrink-0">
                    <BadgeIcon />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="font-semibold text-surface-900 dark:text-white text-sm leading-snug">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-sm text-accent-600 dark:text-accent-400 font-medium mt-0.5">
                      {item.subtitle}
                    </p>
                  )}
                  {item.meta && (
                    <p className="text-xs text-surface-500 dark:text-surface-500 mt-1">
                      {item.meta}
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
