import React from 'react';
import { renderToString } from 'react-dom/server';
import { Root } from './App';

/** Build-time only: scripts/prerender.mjs renders the home page with this and
 * splices it into dist/index.html for main.jsx to hydrate. */
export function render() {
  return renderToString(<Root />);
}
