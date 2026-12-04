# Voxiberate website

Static marketing site for [voxiberate.com](https://www.voxiberate.com/).

## Layout

| Path | What it is |
| --- | --- |
| `index.html`, `privacy.html`, `terms.html`, `contact-us.html`, `styles.css`, `favicon.svg` | The built site. This is what gets deployed. Every page also works when opened straight from disk. |
| `src/` | The editable source: `index.html`, the React components (`*.jsx`), the other pages, CSS and favicon. |
| `api/contact.js` | Vercel serverless function behind the contact form. Emails each submission to info@voxiberate.com via Resend, with Reply-To set to the sender. |
| `src/build.js` | Builds the root pages from `src/`. It inlines React 18.3.1 and precompiles the JSX, so the deployed site loads no scripts from a CDN. |

## Making changes

1. Edit files in `src/`.
2. Run `npm install` (first time only), then `npm run rebuild`.
3. Commit both `src/` and the rebuilt root files.

## Deploying on Vercel

Import the repo in Vercel with the **Other** framework preset and no build command; Vercel serves the root files as they are. `.vercelignore` keeps `src/` and the tooling out of the deployment.

## Notes

- The contact form posts to `/api/contact` (`api/contact.js`). It needs these Vercel environment variables:
  - `RESEND_API_KEY` (required): an API key from resend.com.
  - `CONTACT_FROM` (optional): the sender, e.g. `Voxiberate website <website@voxiberate.com>` once voxiberate.com is verified in Resend. Defaults to `onboarding@resend.dev`, which Resend only delivers to the email address of the Resend account owner.
  - `CONTACT_TO` (optional): defaults to `info@voxiberate.com`.
  Without `RESEND_API_KEY` the form shows "please email info@voxiberate.com".
- Fonts load from Google Fonts.
