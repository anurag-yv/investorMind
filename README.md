# InvestorMind

**Investment research agent.** Enter any public company name, and InvestorMind runs a multi-step research pipeline — ticker resolution, financials, news aggregation, sentiment analysis, SWOT generation, and investment scoring — then returns a structured **Invest / Hold / Pass** recommendation.


---

## Overview

InvestorMind is a full-stack web application that automates the grunt work of equity research. Instead of checking five different websites for a stock's financials, recent news, and sentiment, you type a company name once and get a consolidated report with a clear call to action.

**What it does end-to-end:**

1. Accepts a company name (e.g., "Microsoft", "Apple", "AMD")
2. Resolves it to a stock ticker via Yahoo Finance search
3. Fetches fundamental financial data (market cap, P/E, EPS, margins, revenue, etc.)
4. Searches the web for recent news and competitive landscape
5. Runs keyword-based sentiment analysis on the collected articles
6. Generates a SWOT analysis from the combined data
7. Calculates a 0–100 investment score with a recommendation
8. Returns a structured JSON report to the frontend for rendering

---

## How to run it

### Requirements

- **Node.js 18+**
- A **Tavily API key** (free at [tavily.com](https://tavily.com)) — required for web search
- An **Alpha Vantage API key** (free at [alphavantage.co](https://www.alphavantage.co/support/#api-key)) — optional but recommended for richer financial data

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/anurag-yv/investorMind
cd pt

# 2. Backend
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and add your API keys:

```env
TAVILY_API_KEY=tvly-...   # required
ALPHA_VANTAGE_API_KEY=...  # optional but recommended
```

### Run

**Terminal 1 — API server (port 3001)**

```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend UI (port 5173)**

```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

### Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `TAVILY_API_KEY` | **Yes** | Web + news search via Tavily |
| `ALPHA_VANTAGE_API_KEY` | No | Richer financial data (free tier: 5 req/min) |
| `OPENAI_API_KEY` | No | Reserved for future LLM narrative expansion |
| `PORT` | No | Server port (default 3001) |
| `CORS_ORIGIN` | No | Frontend URL (default http://localhost:5173) |

### Health check & research example

```bash
# Health
curl http://localhost:3001/api/health

# Research a company
curl -X POST http://localhost:3001/api/research \
  -H "Content-Type: application/json" \
  -d '{"company":"Microsoft"}'
```

---

## How it works — architecture

```
User → React UI → POST /api/research
                       ↓
               Research Service
                       ↓
          ┌── Sequential Graph ──┐
          │ 1. searchCompany     │ → ticker resolution
          │ 2. fetchCompanyProfile│ → financial metrics
          │ 3. financialAnalysis  │ → enriches state
          │ 4. newsAnalysis       │ → web search for news
          │ 5. marketSentiment    │ → keyword sentiment
          │ 6. swotGeneration     │ → strengths/weaknesses
          │ 7. investmentScoring  │ → 0-100 score
          │ 8. finalDecision      │ → package reasoning
          │ 9. outputFormatting   │ → structured response
          └──────────────────────┘
                       ↓
               Structured Report
```

The research pipeline is implemented as a **sequential graph** in `backend/src/graph/workflow.js`. Each step is a pure function that takes the shared `state` object and returns a new state with its results attached. Errors in non-critical steps are caught and stored — the pipeline continues with partial data rather than crashing.

### Key files

| Path | Role |
|------|------|
| `src/tools/financeTool.js` | Ticker lookup + financial data (Yahoo Finance + Alpha Vantage) |
| `src/tools/searchTool.js` | Web search via Tavily |
| `src/tools/newsTool.js` | News-specific search via Tavily |
| `src/tools/sentimentTool.js` | Keyword-based bullish/bearish sentiment analysis |
| `src/tools/swotTool.js` | SWOT generation from financial + sentiment data |
| `src/tools/scoringTool.js` | 0–100 investment score with heuristics |
| `src/graph/workflow.js` | Sequential pipeline orchestrator |
| `src/graph/nodes.js` | Individual pipeline step implementations |
| `src/services/researchService.js` | Entry point: validates, runs workflow, formats output |

---

## Key decisions & trade-offs

| Decision | Rationale | Trade-off |
|----------|-----------|-----------|
| **Sequential graph (not LangGraph runtime)** | Clear control flow, easy to debug, zero heavy graph dependencies at runtime | No dynamic branching or conditional routing |
| **Yahoo Finance as primary data source** | Free, no API key needed, works immediately | Unofficial endpoints; could break if Yahoo changes their APIs |
| **Keyword-based sentiment** | Fast (<100ms), no model cost, transparent logic | Less nuanced than an LLM classifier; misses sarcasm/context |
| **Alpha Vantage as fallback** | Official API with structured fundamentals | Free tier limited to 5 requests/minute; requires a key |
| **Tavily for news + web search** | Single API for both news and general web search, good relevance scoring | Paid tier needed for high-volume usage |
| **No database** | Zero infrastructure to maintain; state is ephemeral per request | No caching; repeated searches for the same company hit APIs each time |
| **Print-to-PDF export** | Zero JavaScript dependencies | Less polished than a dedicated PDF library like jsPDF |
| **Client-rendered reasoning** | Always works without OpenAI key | Less narrative flair than a live LLM-generated thesis |

### What I left out (and why)

- **User authentication** — Out of scope; this is a research demo, not a multi-user platform
- **Database / caching** — Adds setup complexity without clear benefit for a demo; would add Redis if scaled
- **Unit tests** — Trade-off for development speed; would add Jest tests for scoring and SWOT heuristics in production
- **Deployment** — The app is designed to be deployable (env vars, CORS config, static build), but deployment setup was outside the task scope
- **LLM narrative generation** — The OpenAI key is reserved for future use; the current pipeline works fully without it

---

## Example runs

### Microsoft (MSFT) — Score: 96/100 → **Invest**

```
Ticker: MSFT
Market Cap: $2.86T | P/E: 22.94 | EPS: $16.79
Revenue: $318.27B | Profit Margin: 39.3% | ROE: 34.0%
Sentiment: Bullish (26 bullish vs 16 bearish signals)
Recommendation: Invest
Key drivers: Strong margins, excellent ROE, bullish market sentiment
```

### Apple (AAPL) — Score: 100/100 → **Invest**

```
Ticker: AAPL
Market Cap: $4.63T | P/E: 38.17 | EPS: $8.26
Revenue: $451.44B | Profit Margin: 27.2% | ROE: 141.5%
Sentiment: Bullish (52 bullish vs 15 bearish signals)
Recommendation: Invest
Key drivers: Exceptional ROE, strong margins, positive sentiment
```

### AMD (expected) — Score: Varies

Example request:
```bash
curl -X POST http://localhost:3001/api/research \
  -H "Content-Type: application/json" \
  -d '{"company":"AMD"}'
```

The pipeline resolves semiconductor companies correctly via Yahoo Finance's search and returns comparable metrics, SWOT, and a scored recommendation.

---

## What I would improve with more time

1. **Streaming pipeline events (SSE)** — Push each node's completion status to the frontend in real-time so users see progress as it happens, rather than waiting for the full response

2. **Optional OpenAI integration** — Add a final pipeline node that takes the structured data and writes a free-form investment thesis with narrative reasoning

3. **Competitor comparison** — Accept multiple tickers and generate a side-by-side comparison table

4. **Caching layer (Redis)** — Cache financial data by ticker for 15–60 minutes to reduce API calls and speed up repeat searches

5. **Historical chart data** — Pull 1-year price history and render a performance chart alongside the metrics

6. **Unit tests** — Jest test suite for the scoring algorithm, SWOT generator, and sentiment analyzer

7. **Error recovery** — Retry logic with exponential backoff for transient API failures (Yahoo Finance 429s, network blips)

8. **Deploy** — Frontend on Vercel, backend on Railway/Render, with proper CORS and environment configuration

---

## Development notes

### Project structure

```
pt/
├── backend/
│   ├── .env.example          # Template for environment variables
│   ├── package.json
│   └── src/
│       ├── index.js          # Express server entry point
│       ├── config/           # Environment config loader
│       ├── controllers/      # Route handlers
│       ├── graph/            # state.js, nodes.js, workflow.js
│       ├── middleware/       # Error handler, rate limiter
│       ├── prompts/          # System prompts (future OpenAI use)
│       ├── routes/           # API route definitions
│       ├── services/         # Business logic layer
│       ├── tools/            # Single-purpose data tools
│       └── utils/            # Validation schemas, error classes
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/       # Reusable UI components
│       ├── context/          # React context for research state
│       ├── hooks/            # Custom hooks (useTypewriter)
│       ├── pages/            # LandingPage, ReportPage
│       ├── services/         # API client
│       └── utils/            # Formatters, localStorage helpers
└── .gitignore
```

### Key bug fix (notable during development)

The original `searchTicker()` function queried Alpha Vantage first, which returned `MSF0.FRK` (a Frankfurt-listed CDR) as the top result for "Microsoft" instead of the primary US ticker `MSFT`. The fix swapped the search priority to Yahoo Finance first and added US-market filtering to the Alpha Vantage fallback. See `src/tools/financeTool.js` for details.

---


## License

MIT — for educational / portfolio use.