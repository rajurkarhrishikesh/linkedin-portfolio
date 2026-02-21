/**
 * LinkedIn Profile Data Extractor (2026 DOM structure)
 *
 * HOW TO USE:
 * 1. Open a LinkedIn profile page in Chrome (logged in)
 * 2. Scroll ALL the way down so every section lazy-loads, then scroll back up
 * 3. Open DevTools (F12) → Console tab
 * 4. Paste this entire script and press Enter
 * 5. profile.json will download + be copied to clipboard
 * 6. Replace  src/data/profile.json  in the project with it
 */

(async function extractLinkedInProfile() {
  const text = (el) => el?.innerText?.trim() ?? '';
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  function findSectionByViewName(name) {
    const el = qs(`[data-view-name="${name}"]`);
    return el?.closest('section') ?? el;
  }

  function findSectionByHeading(heading) {
    const h2s = qsa('h2');
    for (const h2 of h2s) {
      if (text(h2).toLowerCase() === heading.toLowerCase()) {
        return h2.closest('section') || h2.closest('[data-view-name]') || h2.parentElement?.parentElement?.parentElement;
      }
    }
    return null;
  }

  function getSection(viewName, fallbackHeading) {
    return findSectionByViewName(viewName) || findSectionByHeading(fallbackHeading);
  }

  // ── Scroll to load lazy sections ────────────────────────
  async function scrollToLoadAll() {
    return new Promise((resolve) => {
      let prev = -1;
      const t = setInterval(() => {
        window.scrollBy(0, 600);
        const cur = document.documentElement.scrollTop;
        if (cur === prev) {
          clearInterval(t);
          window.scrollTo(0, 0);
          setTimeout(resolve, 800);
        }
        prev = cur;
      }, 250);
    });
  }

  console.log('[Extractor] Scrolling to load all sections…');
  await scrollToLoadAll();
  console.log('[Extractor] Extracting…');

  // ── Top Card (name, headline, location, photos) ─────────
  const topCard = qs('[componentkey*="Topcard"]') ||
    qs('section');

  const profilePhotoEl =
    qs('[data-view-name="profile-top-card-member-photo"] img[src*="profile-displayphoto"]') ||
    qs('[data-view-name="profile-top-card-member-photo"] img[data-loaded]');
  const profilePhoto = profilePhotoEl?.src || '';

  const bannerEl = qs('img[alt="Cover photo"][src*="profile-displaybackground"]');
  const banner = bannerEl?.src || '';

  const nameEl =
    qs('[data-view-name="profile-top-card-verified-badge"] h2') ||
    qs('h2[class*="dfe14dc5"]');
  const fullName = text(nameEl);

  // Headline and location sit in the top-card section after the name
  let headline = '';
  let location = '';
  if (topCard) {
    const allP = qsa('p', topCard);
    for (const p of allP) {
      const t = text(p);
      if (!t || t.length < 3) continue;
      if (!headline && p.className.includes('_2ef9145d') && !p.closest('[data-view-name="profile-top-card-verified-badge"]')) {
        headline = t;
      }
      if (!location && p.className.includes('f699eb09') && !p.className.includes('ee44182b')) {
        location = t;
      }
    }
  }

  // ── About ───────────────────────────────────────────────
  const aboutSection = getSection('profile-card-about', 'About');
  let about = '';
  let topSkills = '';
  if (aboutSection) {
    const expandable = qs('[data-testid="expandable-text-box"]', aboutSection);
    if (expandable) {
      const clone = expandable.cloneNode(true);
      const btn = clone.querySelector('button');
      if (btn) btn.remove();
      about = clone.innerText.trim();
    }
    const skillsP = qsa('p', aboutSection);
    for (const p of skillsP) {
      const t = text(p);
      if (t.includes('•') && t.toLowerCase() !== 'top skills') {
        topSkills = t;
        break;
      }
    }
  }

  // ── Experience ──────────────────────────────────────────
  function parseExperience() {
    const section = getSection('profile-card-experience', 'Experience');
    if (!section) return [];
    const results = [];

    const items = qsa('[componentkey^="entity-collection-item"]', section);
    if (items.length === 0) {
      // Fallback: split by <hr>
      return parseExperienceFallback(section);
    }

    for (const item of items) {
      const entry = parseOneExperienceBlock(item);
      if (entry) results.push(entry);
    }
    return results;
  }

  function parseOneExperienceBlock(block) {
    const logoEl = qs('[data-view-name="experience-company-logo-click"] img[data-loaded]', block) ||
      qs('figure[aria-label*="logo"] img[data-loaded]', block);
    const companyLogo = logoEl?.src || '';

    const boldPs = qsa('p', block).filter((p) => p.className.includes('_2ef9145d'));
    const metaPs = qsa('p', block).filter((p) => p.className.includes('f699eb09'));
    const descEls = qsa('[data-testid="expandable-text-box"]', block);

    const subRoles = qsa('ul li', block);
    if (subRoles.length > 0) {
      const companyP = boldPs[0];
      const company = text(companyP) || '';
      const roles = subRoles.map((li) => {
        const rBold = qsa('p', li).filter((p) => p.className.includes('_2ef9145d'));
        const rMeta = qsa('p', li).filter((p) => p.className.includes('f699eb09'));
        const rDesc = qs('[data-testid="expandable-text-box"]', li);
        return {
          title: text(rBold[0]) || '',
          dateRange: text(rMeta[0]) || '',
          location: text(rMeta[1]) || '',
          description: rDesc ? rDesc.innerText.trim() : '',
        };
      }).filter((r) => r.title);
      if (roles.length > 0) return { company, companyLogo, roles };
    }

    // Single role
    const allBold = boldPs;
    const title = text(allBold[0]) || '';
    let company = '';
    const secondaryPs = qsa('p', block).filter((p) => p.className.includes('d2b02e04') || p.className.includes('_5af038a6'));
    for (const sp of secondaryPs) {
      const t = text(sp);
      if (t && !t.includes('·') && !t.match(/\d{4}/) && t.length > 2 && t !== title) {
        company = t;
        break;
      }
    }
    if (!company && allBold.length > 1) company = text(allBold[1]);

    const desc = descEls.length > 0 ? descEls[0].innerText.trim() : '';
    return {
      company: company || title,
      companyLogo,
      roles: [{
        title,
        dateRange: text(metaPs[0]) || '',
        location: text(metaPs[1]) || '',
        description: desc,
      }],
    };
  }

  function parseExperienceFallback(section) {
    const results = [];
    const hrs = qsa('hr', section);
    const contentDiv = section.querySelector('[class*="c9b59583"]') || section;
    const blocks = qsa(':scope > div > div', contentDiv);
    for (const block of blocks) {
      const entry = parseOneExperienceBlock(block);
      if (entry && (entry.company || entry.roles?.[0]?.title)) results.push(entry);
    }
    return results;
  }

  // ── Generic section (Education, Certs, Projects) ────────
  function parseGenericSection(viewName, fallbackHeading) {
    const section = getSection(viewName, fallbackHeading);
    if (!section) return [];
    const results = [];

    const dividers = qsa('hr', section);
    const container = section;

    const boldPs = qsa('p', container).filter((p) => p.className.includes('_2ef9145d'));

    const itemBlocks = qsa('[class*="_7c6adb66"]', container);
    const blocks = itemBlocks.length > 0 ? itemBlocks : [container];

    for (const block of blocks) {
      const bps = qsa('p', block).filter((p) => p.className.includes('_2ef9145d'));
      const sps = qsa('p', block).filter((p) =>
        (p.className.includes('d2b02e04') || p.className.includes('_5af038a6')) && !p.className.includes('_2ef9145d')
      );
      const mps = qsa('p', block).filter((p) => p.className.includes('f699eb09'));
      const descEl = qs('[data-testid="expandable-text-box"]', block);
      const imgEl = qs('figure img[data-loaded]', block);

      const title = text(bps[0]) || '';
      if (!title) continue;

      results.push({
        title,
        subtitle: text(sps[0]) || '',
        meta: text(mps[0]) || text(sps[1]) || '',
        description: descEl ? descEl.innerText.trim().replace(/…\s*more$/, '').trim() : '',
        image: imgEl?.src || '',
      });
    }

    return results;
  }

  // ── Skills ──────────────────────────────────────────────
  function parseSkills() {
    const section = getSection('profile-card-skills', 'Skills');
    if (!section) return [];
    const results = [];

    const skillBlocks = qsa('[componentkey*="profile.skill"]', section);
    for (const block of skillBlocks) {
      if (block.querySelector('hr')) continue; // divider wrapper
      const bps = qsa('p', block).filter((p) => p.className.includes('_2ef9145d'));
      const name = text(bps[0]) || '';
      if (name && name !== 'Endorse') results.push({ name, endorsements: '' });
    }

    if (results.length === 0 && topSkills) {
      topSkills.split('•').map((s) => s.trim()).filter(Boolean).forEach((s) => {
        results.push({ name: s, endorsements: '' });
      });
    }
    return results;
  }

  // ── Recommendations ─────────────────────────────────────
  function parseRecommendations() {
    const section = getSection('profile-card-recommendations', 'Recommendations');
    if (!section) return [];
    const results = [];

    const recBlocks = qsa('[data-view-name="profile-recommendations-details-view"]', section);
    for (const block of recBlocks) {
      const links = qsa('a[href*="/in/"]', block);
      for (const link of links) {
        const bps = qsa('p', link).filter((p) => p.className.includes('_2ef9145d'));
        const authorName = text(bps[0]) || '';
        if (!authorName) continue;

        const allPs = qsa('p', link);
        let relationship = '';
        let recText = '';
        for (const p of allPs) {
          const t = text(p);
          if (t.includes('managed') || t.includes('worked') || t.includes('reported')) {
            relationship = t;
          }
        }

        const expandable = qs('[data-testid="expandable-text-box"]', link) ||
          qs('span[class*="fac7c229"]', link);
        recText = expandable ? expandable.innerText.trim() : '';

        const imgEl = qs('figure img[data-loaded]', link);

        if (recText) {
          results.push({
            author: authorName,
            relationship,
            text: recText,
            image: imgEl?.src || '',
          });
        }
      }
    }
    return results;
  }

  // ── Contact Info ────────────────────────────────────────
  const profileUrl = window.location.href.split('?')[0];

  // ── Assemble ────────────────────────────────────────────
  const profile = {
    basics: {
      name: fullName,
      headline,
      location,
      photo: profilePhoto,
      banner,
      about,
      email: '',
      website: '',
      github: '',
      linkedin: profileUrl,
      twitter: '',
    },
    experience: parseExperience(),
    education: parseGenericSection('profile-card-education', 'Education'),
    certifications: parseGenericSection('profile-card-licenses-and-certifications', 'Licenses & certifications'),
    skills: parseSkills(),
    projects: parseGenericSection('profile-card-projects', 'Projects'),
    publications: parseGenericSection('profile-card-publications', 'Publications'),
    honors: parseGenericSection('profile-card-honors', 'Honors & awards'),
    volunteering: parseGenericSection('profile-card-volunteering', 'Volunteer experience'),
    recommendations: parseRecommendations(),
    contact: { links: [] },
  };

  // ── Output ──────────────────────────────────────────────
  const json = JSON.stringify(profile, null, 2);

  try {
    await navigator.clipboard.writeText(json);
    console.log('[Extractor] JSON copied to clipboard');
  } catch {
    console.log('[Extractor] Clipboard unavailable — downloading instead');
  }

  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'profile.json';
  a.click();
  URL.revokeObjectURL(url);

  console.log('[Extractor] profile.json downloaded');
  console.log('[Extractor] Place it at  src/data/profile.json  then run  npm run build');
  console.log(profile);
  return profile;
})();
