// Every page of the site with its title and its description for search engines and shared links.
// The build writes one HTML file for each entry, and the site map.
import { GUIDES, pathOf } from './guides';

export const SITE = 'https://www.palm-consult.com';

const page = (name, description) => ({ title: `${name} — Palm Consult`, description });

export const PAGES = {
  '/': {
    title: 'Palm Consult — Training and coaching for businesses',
    description:
      'Training, coaching and practical guidance for businesses that want to follow their numbers, organize their work and grow with confidence.',
  },
  '/about': page(
    'About',
    'Your education plan, built by our team around your goals. See the five areas it draws on and how we can help your business.'
  ),
  '/services': page(
    'Services',
    'Become a partner and gain full access to our services: courses to build your knowledge, and people to help you use it.'
  ),
  '/services/training-xalc2': page(
    'Training courses',
    'More than 200 recorded lessons, with short quizzes along the way and a full interactive test at the end of each course.'
  ),
  '/services/coaching-npxcw': page(
    '24/7 customer care',
    'Weekly 1-on-1 coaching, a dedicated account specialist and help with planning the future of your business.'
  ),
  '/education': page(
    'Education',
    'Five practical areas that help a business run well, each with a guide in plain language, and a self-check that suggests where to begin.'
  ),
  ...Object.fromEntries(
    GUIDES.map((guide) => [
      pathOf(guide),
      page(guide.name, `${guide.short} A practical guide with a worked example and first steps.`),
    ])
  ),
  '/how-it-works': page(
    'How it works',
    'A clear path from your goals to your next stage: set your goals, build your education plan, learn at your level and put it to work.'
  ),
  '/who-we-help': page(
    'Who we help',
    'For new businesses taking the first step, and for established businesses ready for the next one.'
  ),
  '/join': page('Contact us', 'Tell us about your business and what you want to achieve.'),
  '/privacy-policy': page('Privacy Policy'),
  '/cookie-policy': page('Cookie Policy'),
  '/terms-and-conditions': page('Terms and Conditions'),
};
