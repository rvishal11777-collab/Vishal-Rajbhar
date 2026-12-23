import React from 'react';
import { createRoot } from 'react-dom/client';
import { routes } from './routes.js';

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const Page = routes[path] || routes['/'];
document.title = Page.title || document.title;

createRoot(document.getElementById('root')).render(<Page />);

// Arriving with a #section in the address (e.g. /#contact from another page): scroll to it once the page is drawn.
if (window.location.hash) {
  setTimeout(() => {
    const el = document.getElementById(window.location.hash.slice(1));
    if (el) el.scrollIntoView();
  }, 300);
}
