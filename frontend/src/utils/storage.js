const HISTORY_KEY = 'investormind_search_history';
const MAX_HISTORY = 12;

export function getSearchHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToSearchHistory(company, ticker) {
  try {
    const history = getSearchHistory().filter(
      (item) => item.company.toLowerCase() !== company.toLowerCase()
    );
    history.unshift({
      company,
      ticker: ticker || null,
      timestamp: Date.now(),
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
  } catch {
    // localStorage may be unavailable
  }
}

export function clearSearchHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}
