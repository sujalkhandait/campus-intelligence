# JavaScript conversion notes

This project has been converted from TypeScript/TSX to JavaScript/JSX.

- `.tsx` files are now `.jsx`.
- `.ts` files are now `.js`.
- TypeScript annotations and interfaces were removed by the TypeScript transpiler. Runtime enums in `src/types.js` were retained as JavaScript objects.
- `index.html` now loads `src/main.jsx`.
- `vite.config.ts` is now `vite.config.js` with ESM-safe path resolution.
- `server.ts` is now `server.js`.
- `tsconfig.json` and TypeScript-only development dependencies were removed.
- HTML files in `design/` are preserved unchanged as design references.

## Run locally

1. Install Node.js 20.19+ (Vite 8 requirement) and npm.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add `GEMINI_API_KEY` if you want live AI analysis.
4. Run `npm run dev` and open `http://localhost:3000`.
5. For production: `npm run build`, then `npm start`.

The ZIP supplied did not include `node_modules`, so dependency installation and a full Vite build must be run in your environment.
