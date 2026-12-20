import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import { Root } from './App';
import { scrollToHashOnLoad } from './lib/hashScroll';

// Hydrate, not createRoot: dist/index.html carries React's own first render of
// <Root /> (scripts/prerender.mjs, renderToString). Rebuilding it instead threw
// the static page away and repainted the hero once the bundle ran, which is
// what Chrome took as the home page LCP (D7, 2026-12-20). The first client
// render must stay identical to the server one: read window, navigator,
// storage or the clock in an effect, never during render (see useDevice).
ReactDOM.hydrateRoot(document.getElementById('root'), <Root />);

scrollToHashOnLoad();
