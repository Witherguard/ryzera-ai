# Ryzera AI

Standalone website for Ryzera AI, published with GitHub Pages.

## Architecture

- Plain HTML, CSS, and JavaScript
- No framework or build step
- No external AI API, account requirement, or platform-specific hosting dependency
- Supabase stores automation-review requests
- The Supabase browser key is publishable by design
- Row-level security allows public inserts but blocks public reads

## Local preview

Open `index.html` in a browser or serve this folder with any static web server.

## Deployment

GitHub Pages publishes the `main` branch from the repository root.
