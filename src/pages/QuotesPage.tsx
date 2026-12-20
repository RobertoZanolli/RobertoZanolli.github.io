import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';

interface Quote {
  q: string;
  a: string;
}

interface CachedQuotes {
  quotes: Quote[];
  timestamp: number;
}

const CACHE_KEY = 'dailyQuotes';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const FALLBACK_QUOTES: Quote[] = [
  { q: 'The only way to do great work is to love what you do.', a: 'Steve Jobs' },
  { q: "Life is what happens when you're busy making other plans.", a: 'John Lennon' },
  {
    q: 'The future belongs to those who believe in the beauty of their dreams.',
    a: 'Eleanor Roosevelt',
  },
  { q: 'In the middle of difficulty lies opportunity.', a: 'Albert Einstein' },
  {
    q: 'Success is not final, failure is not fatal: It is the courage to continue that counts.',
    a: 'Winston Churchill',
  },
  { q: 'The best way to predict the future is to create it.', a: 'Peter Drucker' },
  { q: "Believe you can and you're halfway there.", a: 'Theodore Roosevelt' },
  {
    q: 'It does not matter how slowly you go as long as you do not stop.',
    a: 'Confucius',
  },
  {
    q: "Everything you've ever wanted is on the other side of fear.",
    a: 'George Addair',
  },
  {
    q: 'The only limit to our realization of tomorrow is our doubts of today.',
    a: 'Franklin D. Roosevelt',
  },
];

function getRandomFallbackQuotes(): Quote[] {
  const randomIndex = Math.floor(Math.random() * FALLBACK_QUOTES.length);
  return [FALLBACK_QUOTES[randomIndex]];
}

function readCachedQuotes(now: number): Quote[] | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedQuotes;
    if (
      parsed &&
      typeof parsed.timestamp === 'number' &&
      now - parsed.timestamp < ONE_DAY_MS &&
      Array.isArray(parsed.quotes) &&
      parsed.quotes.length > 0
    ) {
      return parsed.quotes;
    }
  } catch {
    return null;
  }
  return null;
}

export function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    const now = Date.now();
    const cached = readCachedQuotes(now);

    if (cached) {
      setQuotes(cached);
      return;
    }

    async function loadQuotes() {
      try {
        const response = await fetch('https://zenquotes.io/api/random');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = (await response.json()) as Quote[];
        if (!Array.isArray(data) || data.length === 0 || !data[0].q || !data[0].a) {
          throw new Error('Invalid response format');
        }
        window.localStorage.setItem(CACHE_KEY, JSON.stringify({ quotes: data, timestamp: now }));
        if (!cancelled) setQuotes(data);
      } catch {
        const fallback = getRandomFallbackQuotes();
        window.localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ quotes: fallback, timestamp: now })
        );
        if (!cancelled) setQuotes(fallback);
      }
    }

    loadQuotes();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Layout title="quotes - roberto zanolli">
      <h1>quotes</h1>
      <p>a daily quote to keep you motivated.</p>

      <div id="quotes-container">
        {quotes ? (
          quotes.map((quote, index) => (
            <motion.blockquote
              key={`${quote.a}-${index}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>{quote.q.toLowerCase()}</p>
              <cite>{(quote.a || 'unknown').toLowerCase()}</cite>
            </motion.blockquote>
          ))
        ) : (
          <p>loading quote...</p>
        )}
      </div>

      <p className="attribution">
        Inspirational quotes provided by{' '}
        <a href="https://zenquotes.io/" target="_blank" rel="noopener noreferrer">
          zenquotes api
        </a>
      </p>
    </Layout>
  );
}
