// config/utils.js
import { mpesaPages } from './pages.js';

// Each node defines valid transitions
export const navigationMap = {
  landingPage: {
    '1': 'sendMoney.main',
    '2': 'withdrawCash.main',
    '3': 'buyAirtime.main',
    '4': 'loansAndSavings.main',
    '98': 'lastPage',
  },
  'sendMoney.main': {
    '1': 'sendMoney.toMpesa.step1',
    '00': 'landingPage',
  },
  'withdrawCash.main': { '00': 'landingPage' },
  'buyAirtime.main': { '00': 'landingPage' },
  'loansAndSavings.main': { '00': 'landingPage' },
  lastPage: { '0': 'landingPage' },
};

// Core state transition logic
export const getNextPage = (session, input) => {
  const { currentPage } = session;

  // Handle Home and Back navigation
  if (input === '00') return 'landingPage';
  if (input === '0') return session.history.at(-1) || 'landingPage';

  const nextPage = navigationMap[currentPage]?.[input];
  if (nextPage) {
    session.history.push(currentPage);
    return nextPage;
  }

  return 'errorPage'; // fallback
};

// Helper to fetch text content
export const getPageContent = (page, session) => {
  const parts = page.split('.');
  let content = mpesaPages;

  for (const part of parts) content = content[part];
  if (typeof content === 'function')
    return content(session.data.phone, session.data.amount);

  return content;
};
