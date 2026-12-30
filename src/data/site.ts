// Edit this file to personalize the site.
export type SocialIconName = 'substack' | 'linkedin' | 'instagram' | 'mail';

export const site = {
  name: 'Natalie Cummings',
  // Short descriptors shown on the home page.
  roles: ['Passion Project by London Sperry', 'Slow Burn by Ali Rosen'],
  books: ['Most Ardently Yours by Freya Sampson', 'Small Things like These by Claire Keegan'],
  headline: 'When I\'m not holding down the fort in corporate America, I like to write, craft, & travel.',
  description: 'Personal website of Natalie Cummings: information about my novels & a second home for my blog posts.',
  email: 'nataliecummingsauthor@gmail.com',
  // Blog posts on the site are pulled from this Substack's RSS feed at build time.
  substack: 'https://monthlie.substack.com',
  bio: [
    'I\'m Natalie.  I write stories about falling in love, because more often than not, I think loving others is kind of the whole point.',
    'Two truths and a lie:',
    '1. I competed in the National Spelling Bee',
    '2. I practiced gymnastics for 10 years',
    '3. I have snorkeled with wild seals',
    'Answer is on the last page of the slideshow below :)',
  ],
  // Optional image descriptions for screen readers (not shown on the page) for the About
  // page slideshow (images live in src/assets/about/).
  aboutCaptions: ['About Me', 'College', 'Travel', 'Crafts', 'Art', 'Truths'],
  interests: ['Travel', 'Baking', 'Crochet', 'Painting', 'Music'],
  socials: [
    { name: 'Substack', url: 'https://monthlie.substack.com', icon: 'substack' },
    { name: 'Instagram', url: 'https://instagram.com/nataliecummingsauthor', icon: 'instagram' },
  ] as Array<{ name: string; url: string; icon: SocialIconName }>,
};
