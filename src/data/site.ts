// Edit this file to personalize the site.
export type SocialIconName = 'github' | 'twitter' | 'linkedin' | 'instagram' | 'mail' | 'rss';

export const site = {
  name: 'Natalie Cummings',
  // Short descriptors shown on the home page.
  roles: ['Writer', 'Engineer', 'Maker'],
  headline: 'I write stories, build software, and share the things I make.',
  description:
    'Personal website of Natalie Cummings: writing, projects, and a little about me.',
  email: 'hello@example.com',
  // Put a photo in src/assets/ and import it in src/pages/index.astro (see README).
  bio: [
    'Hello! I’m Natalie, a writer and builder with interests that wander between fiction, technology, and craft.',
    'This site collects my writing, the projects I’ve made, and a few notes about who I am.',
  ],
  interests: ['Fiction', 'Essays', 'Software', 'Design', 'Books', 'Coffee'],
  socials: [
    { name: 'GitHub', url: 'https://github.com/ncummings2017-bit', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/your-profile', icon: 'linkedin' },
    { name: 'Instagram', url: 'https://instagram.com/your-handle', icon: 'instagram' },
  ] as Array<{ name: string; url: string; icon: SocialIconName }>,
};
