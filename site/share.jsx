import React from 'react';
import { createRoot } from 'react-dom/client';
import { SharedTournamentScreen } from '../ArcheryScorecard.jsx';
const NOTES = "code-notes/site/share.jsx.md";

const shareToken = new URLSearchParams(window.location.search).get('share');

createRoot(document.getElementById('root')).render(<SharedTournamentScreen token={shareToken} />);
