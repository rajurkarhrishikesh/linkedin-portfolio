import { useReveal } from '../hooks/useReveal';

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Contact({ data }) {
  const ref = useReveal({ stagger: 100 });

  const links = [
    data.email && { icon: <MailIcon />, label: 'Email', href: `mailto:${data.email}`, value: data.email },
    data.website && { icon: <GlobeIcon />, label: 'Website', href: data.website, value: data.website.replace(/^https?:\/\//, '') },
    data.github && { icon: <GithubIcon />, label: 'GitHub', href: data.github, value: data.github.replace(/^https?:\/\/(www\.)?/, '') },
    data.linkedin && { icon: <LinkedInIcon />, label: 'LinkedIn', href: data.linkedin, value: 'LinkedIn Profile' },
    data.twitter && { icon: <TwitterIcon />, label: 'Twitter / X', href: data.twitter, value: data.twitter.replace(/^https?:\/\/(www\.)?(twitter|x)\.com\//, '@') },
  ].filter(Boolean);

  return (
    <section id="contact" className="section-padding bg-surface-50/50 dark:bg-surface-900/30">
      <div ref={ref} className="section-container text-center">
        <p className="reveal section-title">Contact</p>
        <h2 className="reveal section-heading">Let's Connect</h2>

        <p className="reveal text-surface-600 dark:text-surface-400 max-w-xl mx-auto mb-10 leading-relaxed">
          I'm always open to discussing new opportunities, interesting projects,
          or just having a conversation about technology.
        </p>

        {links.length > 0 ? (
          <div className="reveal flex flex-wrap justify-center gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 glass-card hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <span className="text-surface-500 group-hover:text-accent-500 dark:group-hover:text-accent-400 transition-colors">
                  {link.icon}
                </span>
                <div className="text-left">
                  <p className="text-xs text-surface-500 dark:text-surface-500 font-medium uppercase tracking-wider">
                    {link.label}
                  </p>
                  <p className="text-sm font-medium text-surface-700 dark:text-surface-300 group-hover:text-accent-500 dark:group-hover:text-accent-400 transition-colors">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="reveal">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent-500 hover:bg-accent-600 text-white font-medium transition-all hover:shadow-lg hover:shadow-accent-500/25 hover:-translate-y-0.5"
            >
              <MailIcon />
              Reach Out
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
