// Central site configuration. Edit this file to update site identity and external links.

export const SITE = {
  /** Full name as it appears on the site */
  name: 'Max Harris',
  /** One-line professional specialization — change this to update the tagline site-wide */
  specialization: 'Unreal Engine Programmer',
  /** Browser title (used as suffix for page titles) */
  title: 'Max Harris — Unreal Engine Programmer',
  /** Default meta description */
  description:
    'Portfolio of Max Harris, an Unreal Engine programmer specializing in procedural systems and game design tools.',
  /** Canonical site URL — no trailing slash */
  url: 'https://mharris382.github.io',
  /**
   * Social sharing image path, relative to /public (e.g. '/og-image.png').
   * When null the og:image meta tag is omitted entirely.
   * Recommended size: 1200×630 px.
   */
  ogImage: null as string | null,
};

/**
 * External resource links.
 * Set each value to the actual URL string when it is ready.
 * When null the site renders a clearly labeled non-clickable placeholder.
 */
export const LINKS = {
  /** GitHub profile URL, e.g.  */
  github: 'https://github.com/mharris382',
  /** LinkedIn profile URL */
  linkedin: 'https://www.linkedin.com/in/mharris382',
  /** Contact email address — the mailto: prefix is added automatically */
  email: 'mharris382@gmail.com',
  /** Path to résumé PDF in /public, e.g. '/resume.pdf' */
  resumePdf: null as string | null,
  /** Procedural Architect product site / GitBook URL */
  proceduralArchitect: 'https://better-faster-tech.gitbook.io/procedural-architect',
  /** ArtStation profile URL */
  artstation: null as string | null,
};
