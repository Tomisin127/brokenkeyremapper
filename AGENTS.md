# Project architecture
- Keep the supported React + Vite stack with Tailwind v3 and shadcn/ui; Next.js is not supported in this project.
- Keep reusable landing sections in src/components/landing and shared browser-demo prediction logic in src/lib so keyboard and on-screen controls follow the same rules.
- Wrap the entire application in next-themes ThemeProvider to keep theme controls and notifications consistent.
- Keep public product information in index.html structured data and public/llms.txt aligned with site constants so crawlers and agents receive accurate facts.
