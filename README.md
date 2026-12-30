# Tio Adesanya: engineering portfolio

**Live site:** https://tiosanya.netlify.app/

React, Vite and Tailwind, with a small blog (Hono on Netlify Functions, Turso database).

- Jobs: `src/web/data/experience.ts` (used by Home and About)
- Pages: `src/web/pages/`
- Resume: `public/Tio_Adesanya_Resume.pdf`

```bash
bun install
bun dev
bun run build:netlify
```

The blog's Admin sign-in works only when `ADMIN_PASSWORD` is set on Netlify. Never put a password in the code.

© 2026 Tio Adesanya
