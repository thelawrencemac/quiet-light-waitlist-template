# Quiet Light — Creative Course Waitlist

A responsive, dependency-free landing page template for courses, workshops, memberships and seasonal launches. It uses an original editorial design, warm neutral paper, sage green sections, botanical photographs, and a configurable email waitlist.

**Live demo:** https://quiet-light-waitlist-template.vercel.app

## Use this template

Click **Use this template** on the GitHub repository, then create a new repository in your own account. Customize your copy without modifying the original.

## Run locally

Open `index.html` in your browser or run:

```sh
python3 -m http.server 8080
```

Visit http://localhost:8080. No package installation or build step.

## Customize

- **config.js:** Change brand, text, lesson cards, testimonials, and form destination. Set `logoImage` to a path in `assets/` to replace the centered wordmark with your own logo. Example testimonials are placeholders; replace them with real, approved feedback before publishing.
- **styles.css:** Customize the theme with CSS variables at the top (`--paper`, `--olive-light`, `--olive-dark`, etc.).
- **index.html:** Update the metadata, banner caption, and section markup.
- **assets/:** Replace the generated photographs and bundled fonts. Each lesson has a separate, replaceable image.

## Connect the waitlist

By default the forms are in **demo mode**: they validate fields, show a clear demo message, and do not send or persist personal information.

Set `endpoint` in `config.js` to your own public HTTPS endpoint or a compatible form service. It must accept a POST with JSON `{ name, email, source }` and return an HTTP success status. Configure CORS if the endpoint is on another origin. Do not put API keys or secrets in client-side code. For email marketing integrations, use a server-side endpoint to store the subscription and protect provider credentials. Add your privacy notice and consent flow appropriate to your audience before collecting information.

## Deploy to Vercel

1. Create a new repository using the **Use this template** button.
2. Import it into Vercel using the **Other** framework preset.
3. No build command or install command is needed.
4. Deploy and share the generated URL.

The project includes a Vercel configuration for static hosting.

## Sharing

The photography, design and text are original sample material created for this reusable template, not a direct copy of a third-party page. The bundled typefaces are open-source; their license notices are included when available.
