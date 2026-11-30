import React from 'react';
import { createRoot } from 'react-dom/client';
import ArcheryScorecard, { SharedTournamentScreen } from '../ArcheryScorecard.jsx';
const NOTES = "code-notes/site/entry.jsx.md";

const shareToken = new URLSearchParams(window.location.search).get('share');

createRoot(document.getElementById('root')).render(
  shareToken ? <SharedTournamentScreen token={shareToken} /> : <ArcheryScorecard />
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
