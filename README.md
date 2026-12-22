# PapelessPH

Cute checklists for common Philippine government papers, with reminders. No account or backend: personal data stays in the browser's localStorage.

```bash
npm install
npm run dev                 # http://localhost:3000
npm run lint
npm run build
npm run docs:requirements   # refresh docs/REQUIREMENTS.md after editing data/papers.ts
```

- [Plan](docs/PLAN.md)
- [Requirements and sources](docs/REQUIREMENTS.md)

The coffee link, maker name and report link are in `lib/site.ts`.

Logo files are in `public/brand/` (`logo-on-dark.svg` is for dark backgrounds).

To deploy, import the repo in Vercel. It needs no environment variables or extra settings.
