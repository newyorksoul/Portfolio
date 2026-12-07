## Kristoff's Portfolio

My software engineering portfolio, live at [kristoff.nyc](https://kristoff.nyc): selected work, a case study for [Partycide](https://partycide.com), and a way to get in touch.

The palette comes from my two portraits. Light mode takes the apricot backdrop of one and dark mode the oxblood of the other, and switching themes wipes from one to the other.

## Getting started

1. Clone this repository.
2. Run `pnpm install`.
3. Run `pnpm dev` and open http://localhost:3000.

The contact form sends mail through [Resend](https://resend.com). Set `RESEND_API_KEY` in `.env.local` to turn it on; without it, the form tells visitors to email directly.

## Scripts

- `pnpm dev`: development server
- `pnpm build`: production build
- `pnpm start`: serve the production build
- `pnpm lint`: ESLint

## Editing content

- Projects, experience, skills and the Partycide case study live in `lib/data.ts`.
- A project with `caseStudy: true` gets a page at `/work/[slug]`.
- Images live in `public/images`.

## Built with

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Motion for animation, and Lenis for smooth scrolling
- Resend for the contact form

## Contact

Connect with me on [LinkedIn](https://linkedin.com/in/kborrel) or email hello@kristoff.nyc.
