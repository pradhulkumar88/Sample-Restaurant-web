import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App.jsx';

try {
  const html = renderToString(<App />);
  console.log("SUCCESS! Rendered HTML length:", html.length);
} catch (err) {
  console.error("EXACT RENDER ERROR:", err);
}
