import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Structured data for every guide: a TechArticle and the breadcrumb trail, so search engines and AI answer engines
// can read what a page is and where it sits. The text comes from the page's own frontmatter, never restated here.
const SITE = 'https://barforgeweightlifting.com';

export const onRequest = defineRouteMiddleware((context) => {
  const { entry, head } = context.locals.starlightRoute;
  const id = entry.id.replace(/\/?index$/, '');
  const url = `${SITE}/help/${id ? id + '/' : ''}`;
  const publisher = { '@id': `${SITE}/#org` };
  const crumbs: { name: string; url: string }[] = [{ name: 'Barforge Weightlifting', url: `${SITE}/` }, { name: 'Help', url: `${SITE}/help/` }];
  const isGuide = id.includes('/');
  if (isGuide) crumbs.push({ name: entry.data.title, url });

  const graph: object[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    },
  ];
  if (isGuide) {
    graph.push({
      '@type': 'TechArticle',
      headline: entry.data.title,
      description: entry.data.description,
      url,
      mainEntityOfPage: url,
      inLanguage: 'en',
      about: { '@id': `${SITE}/#app` },
      publisher,
      isPartOf: { '@type': 'WebSite', name: 'Barforge Weightlifting Help', url: `${SITE}/help/` },
    });
  }
  head.push({ tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) });
  // Search results cut long titles, so the tab title ends in the shorter name. The header keeps the full site title.
  const title = head.find((h) => h.tag === 'title');
  if (title?.content) title.content = title.content.replace(/\| Barforge Weightlifting Help$/, '| Barforge Help');
  // Guides are articles; the hub is a plain page.
  if (!isGuide) {
    const og = head.find((h) => h.tag === 'meta' && h.attrs?.property === 'og:type');
    if (og?.attrs) og.attrs.content = 'website';
  }
});
