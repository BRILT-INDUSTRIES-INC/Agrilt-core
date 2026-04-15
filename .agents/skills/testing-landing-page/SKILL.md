# Testing: Agrilt Systems Landing Page

## Overview
Agrilt Systems is a Next.js 16 static landing page with Tailwind CSS v4, TypeScript, and App Router.

## Local Development
```bash
npm install
npm run dev
# App runs at http://localhost:3000
```

## Build & Lint
```bash
npm run build          # Next.js production build (static export to /out)
npx eslint . --ext .ts,.tsx   # Lint
npx tsc --noEmit       # Type check
```

## Static Export
The project is configured with `output: "export"` in `next.config.ts`, producing static HTML in the `/out` directory. This allows deployment to any static hosting.

## Deployment
- **devinapps.com**: Deploy the `/out` directory using the Devin `deploy` tool with `command="frontend"`.
- **Vercel**: Requires a Vercel token. Connect the GitHub repo via Vercel dashboard or use `vercel --prod` CLI.
- No backend or API routes — purely static.

## Testing Approach
This is a single-page marketing site. Testing focuses on:
1. **Content verification**: Each section (Hero, Features, How It Works, About, Footer) renders correct text and structure.
2. **Navigation**: Smooth scroll nav links update the URL hash and scroll to the correct section.
3. **Mobile responsiveness**: At 375px viewport, cards stack vertically, desktop nav links hide, text wraps without overflow.
4. **Visual styling**: Dark background (#0a0a0a), gold accents (#c9a84c), gradient borders on feature cards.

## Key Sections & Expected Content
- **Hero**: "The Future of Agriculture is Decentralized", two CTAs ("Join the Marketplace", "Learn More")
- **Features**: 4 cards — "Direct Farm-to-Market", "Transparent Pricing", "Smart Contract Settlements", "Global Reach"
- **How It Works**: 4 steps numbered 01-04 with connector lines
- **About**: Stats "50K+", "120+", "$2B+"; value props panel (Transparency, Efficiency, Fairness, Security)
- **Footer**: BRILT Industries Inc. copyright, Platform/Company links, social links

## Tips
- Use Chrome DevTools device toolbar (F12 → toggle device toolbar) to test mobile viewports.
- The nav links use anchor hashes (#features, #how-it-works, #about) — verify URL updates on click.
- No authentication or API keys required for testing.
- If deploying via devinapps.com, build first (`npm run build`) then deploy the `out/` directory.

## Devin Secrets Needed
None required for basic testing and devinapps.com deployment.
- **VERCEL_TOKEN** (optional): Only needed if deploying to Vercel via CLI.
