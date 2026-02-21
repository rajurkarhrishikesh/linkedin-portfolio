import { useReveal } from '../hooks/useReveal';

export default function About({ text }) {
  const ref = useReveal();

  if (!text) return null;

  const paragraphs = text.split('\n').filter((p) => p.trim());

  return (
    <section id="about" className="section-padding">
      <div ref={ref} className="section-container">
        <p className="reveal section-title">About</p>
        <h2 className="reveal section-heading">Who I Am</h2>

        <div className="reveal glass-card p-8 sm:p-10">
          <div className="space-y-4">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-surface-600 dark:text-surface-400 leading-relaxed text-base sm:text-lg"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
