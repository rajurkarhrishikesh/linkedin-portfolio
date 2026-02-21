import { useReveal } from '../hooks/useReveal';

function QuoteIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-accent-200 dark:text-accent-800">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.75-9.57 9-10.609L9.995 5.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
    </svg>
  );
}

function AuthorAvatar({ name, image }) {
  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className="w-10 h-10 rounded-full object-cover"
        loading="lazy"
      />
    );
  }

  const initial = name ? name[0].toUpperCase() : '?';
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
      {initial}
    </div>
  );
}

export default function Testimonials({ items }) {
  const ref = useReveal({ stagger: 150 });

  if (!items?.length) return null;

  return (
    <section id="testimonials" className="section-padding">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">Testimonials</p>
        <h2 className="reveal section-heading">What People Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {items.map((item, i) => (
            <div
              key={i}
              className="reveal glass-card p-6 sm:p-8 hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
            >
              <QuoteIcon />
              <p className="text-surface-600 dark:text-surface-400 leading-relaxed text-sm mt-4 flex-1">
                "{item.text}"
              </p>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-surface-100 dark:border-surface-700/50">
                <AuthorAvatar name={item.author} image={item.image} />
                <div>
                  <p className="font-semibold text-surface-900 dark:text-white text-sm">
                    {item.author}
                  </p>
                  {item.relationship && (
                    <p className="text-xs text-surface-500 dark:text-surface-500">
                      {item.relationship}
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
