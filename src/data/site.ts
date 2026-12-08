// Edit this file to personalize the site.
export type SocialIconName = 'substack' | 'linkedin' | 'instagram' | 'mail';

export const site = {
  name: 'Natalie Cummings',
  // Short descriptors shown on the home page.
  roles: ['Writer', 'Maker'],
  headline: 'I write stories and share the things I make.',
  description: 'Personal website of Natalie Cummings: stories, blogs, and the things I make.',
  email: 'hello@example.com',
  // Blog posts on the site are pulled from this Substack's RSS feed at build time.
  substack: 'https://monthle.substack.com',
  bio: [
    'Hello! I’m Natalie. I write stories and love making things.',
    'This site collects my blog posts, the projects I’ve made, and a few notes about who I am.',
  ],
  interests: ['Fiction', 'Essays', 'Design', 'Books', 'Coffee'],
  socials: [
    { name: 'Substack', url: 'https://monthle.substack.com', icon: 'substack' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/your-profile', icon: 'linkedin' },
    { name: 'Instagram', url: 'https://instagram.com/your-handle', icon: 'instagram' },
  ] as Array<{ name: string; url: string; icon: SocialIconName }>,
};
