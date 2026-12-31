import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';

const base = '/velfort_wiki/';
const colours = readFileSync(new URL('./colours.css', import.meta.url), 'utf8');

export default defineConfig({
  lang: 'en',
  title: 'Campus Bridge',
  description: 'What Velfort Campus Bridge does, how to use it, and what is done.',
  base,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'robots', content: 'noindex' }],
    ['style', {}, colours],
  ],
  themeConfig: {
    logo: '/logo.svg',
    sidebar: [
      { text: 'Progress', items: [{ text: 'What is done', link: '/STATUS' }] },
      {
        text: 'Product',
        items: [
          { text: 'User journeys', link: '/USER_JOURNEYS' },
          { text: 'Specification', link: '/SPEC' },
        ],
      },
      {
        text: 'How to use',
        items: [
          { text: 'School portal', link: '/guides/SCHOOL_PORTAL' },
          { text: 'Platform portal', link: '/guides/PLATFORM_PORTAL' },
          { text: 'Joining as a teacher or guardian', link: '/guides/JOINING' },
          { text: 'Parent app', link: '/guides/PARENT_APP' },
        ],
      },
    ],
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local', options: { detailedView: true } },
  },
});
