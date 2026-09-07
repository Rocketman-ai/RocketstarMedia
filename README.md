# RocketStar Media

Marketing site for RocketStar Media, built with Vite + React + TypeScript + Tailwind (shadcn/ui components).

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Outputs to `dist/`.

## Deployment

This site deploys automatically to GitHub Pages via the workflow in
`.github/workflows/deploy.yml` on every push to `main`. It serves from the
custom domain configured in `public/CNAME` (rocketstarmedia.com).

`public/404.html` plus the inline script in `index.html` implement the
standard [SPA-on-GitHub-Pages redirect trick](https://github.com/rafgraph/spa-github-pages),
since GitHub Pages has no server-side rewrites and this app uses client-side
routing (React Router).

First-time setup in the repo's GitHub settings:

1. Settings → Pages → Source → **GitHub Actions**.
2. Settings → Pages → Custom domain → confirm `rocketstarmedia.com` (should
   auto-populate from the `CNAME` file after the first deploy) and enable
   "Enforce HTTPS" once the certificate is issued.
3. At your domain registrar, point DNS at GitHub Pages (A records for the
   apex domain, or a CNAME record if you're using a `www` subdomain).

## Contact form

The contact form posts to [FormSubmit](https://formsubmit.co/) (see
`src/pages/Contact.tsx`), which emails submissions with no backend required.
The **first** submission after deploying triggers a one-time confirmation
email to the destination address — click the link in it to activate delivery
for all future submissions.
