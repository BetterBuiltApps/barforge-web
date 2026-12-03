import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkSince from './src/plugins/remark-since.mjs';
import { released } from '../tools/release.mjs';

// The app's discovery catalog (shared/contracts/discovery.json, field `help`) names a guide slug for every feature. Where an
// existing guide already covers the feature, the catalog slug redirects to it, so the guides keep their own slugs. Only
// from 1.7, the release that ships Explore.
const CATALOG_REDIRECTS = {
  '/train/build-my-workout': '/train/build-a-workout/',
  '/train/cycle-report': '/train/programs/',
  '/train/rest-timer': '/train/log-a-session/',
  '/train/readiness': '/train/programs/',
  '/train/log-book': '/train/prs-and-log-book/',
  '/bar-trace/grade-and-what-to-fix': '/bar-trace/film-a-lift/',
  '/bar-trace/share-the-lift': '/bar-trace/film-a-lift/',
  '/bar-trace/compare': '/bar-trace/film-a-lift/',
  '/bar-trace/progress-over-time': '/bar-trace/film-a-lift/',
  '/bar-trace/delayed-replay': '/bar-trace/film-a-lift/',
  '/bar-trace/filming': '/bar-trace/film-a-lift/',
  '/bar-trace/technique-doctor': '/train/technique-doctor/',
  '/compete/meet-planner': '/more/tools/',
  '/compete/meet-day': '/more/tools/',
  '/compete/sinclair-and-robi': '/more/tools/',
  '/more/strength-ratios': '/more/tools/',
  '/more/reset-your-numbers': '/more/locker/',
  '/more/health': '/more/locker/',
  '/more/settings': '/more/locker/',
  '/more/widgets': '/more/add-the-widget/',
  '/more/import-history': '/start/import-your-history/',
  '/more/clip-storage': '/start/units-and-data/',
};

// Served at barforgeweightlifting.com/help/. The deploy workflow copies dist/ into
// site/dist/help, so the base has to match that path exactly.
export default defineConfig({
  site: 'https://barforgeweightlifting.com',
  base: '/help',
  trailingSlash: 'always',
  redirects: released('1.7') ? CATALOG_REDIRECTS : {},
  // Release gating: text between since markers is dropped until APP_RELEASE reaches that version (tools/release.mjs).
  markdown: { remarkPlugins: [remarkSince] },
  integrations: [
    starlight({
      routeMiddleware: './src/routeData.ts',
      title: 'Barforge Weightlifting Help',
      description: 'Step-by-step guides for Barforge Weightlifting, the snatch and clean & jerk training app: logging sessions, building workouts, Bar Trace and more.',
      // Dark only is the brand. The theme picker is replaced with nothing and
      // the light palette is overridden in custom.css, so no visitor can land
      // in a light theme.
      components: { ThemeSelect: './src/components/NoThemeSelect.astro' },
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'script', content: "document.documentElement.dataset.theme='dark';try{localStorage.setItem('starlight-theme','dark')}catch(e){}" },
        // Same icons and share card as the main site (site/public), which deploys alongside /help.
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' } },
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' } },
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '48x48' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#1A1A1A' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://barforgeweightlifting.com/assets/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'The Barforge Weightlifting wordmark.' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://barforgeweightlifting.com/assets/og.png' } },
      ],
      social: [{ icon: 'external', label: 'barforgeweightlifting.com', href: 'https://barforgeweightlifting.com/' }],
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Training', items: [{ autogenerate: { directory: 'train' } }] },
        { label: 'Bar Trace', items: [{ autogenerate: { directory: 'bar-trace' } }] },
        { label: 'Tools and Locker', items: [{ autogenerate: { directory: 'more' } }] },
        { label: 'Release notes', items: [{ autogenerate: { directory: 'releases' } }] },
      ],
    }),
  ],
});
