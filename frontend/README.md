# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Contact form setup

The contact form sends submissions to Formspree. Create a form in your Formspree
account and set its endpoint in the Vercel project's environment variables:

- Name: `VITE_FORMSPREE_ENDPOINT`
- Value: the form endpoint, for example
  `https://formspree.io/f/your-form-id`

For local development, copy `.env.example` to `.env.local` and replace the
placeholder with your endpoint. Do not commit `.env.local`.

After changing Vercel environment variables, redeploy the project for the
setting to take effect.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
