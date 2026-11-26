# Scaner

Serverless starter for a Solana memecoin discovery and screening service.

## Current status

This is an initial Vercel-compatible scaffold. It does **not** yet fetch token listings, prices, liquidity, holders, or transactions. Provider-specific calls must be implemented and tested against current official API contracts before the scanner is operational.

## Security

- Never commit API keys.
- Set secrets in **Vercel → Project → Settings → Environment Variables**.
- Server-side names: `COINGECKO_API_KEY`, `HELIUS_API_KEY`, `BIRDEYE_API_KEY`, `SOLSCAN_API_KEY`.
- Do not use a `NEXT_PUBLIC_` prefix for secrets.
- `.env.example` contains variable names only.
- Rotate any key pasted into a chat or public repository.
- `/api/health` reports only whether a variable exists. It does not reveal or validate the key.

## API

- `GET /api/health`: reports service status and whether each provider variable is configured.
- `GET /api/scan` or `POST /api/scan`: returns HTTP 501 until the scan pipeline is implemented.

## Deploy

1. Upload these files to a GitHub repository or deploy the project using Vercel's supported project workflow.
2. Add the API keys as Vercel Environment Variables. Do not upload `.env` or real keys.
3. Deploy.
4. Open `/api/health` to check configuration.

## Local development

Requires Node.js 20+.

```bash
npm install
npx vercel dev
```

## Planned architecture

1. Provider adapters: CoinGecko, Helius, Birdeye, Solscan.
2. Normalization: common token, market, liquidity, and transaction records.
3. Screening: launch age, liquidity, volume acceleration, holder concentration, and risk signals.
4. Reliability: caching, timeouts, retries, rate-limit handling, source timestamps, and deduplication.
5. TinyFish: optional fallback for public web pages when direct APIs do not provide required information. The deployed integration stays disabled until its official API contract is confirmed.

A scanner score is not a guarantee of safety or investment returns.
