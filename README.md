<div align="center">
  <img src="./favicon.svg" alt="Ryzera AI logo" width="84">

  <h1>Ryzera AI</h1>

  <p><strong>More opportunities. Less busywork.</strong></p>
  <p>
    Practical, human-centered automation for small businesses—explained clearly,
    built responsibly, and designed around real workflows.
  </p>

  <p>
    <a href="https://saad-workspace.github.io/ryzera-ai/"><strong>Visit the live website →</strong></a>
  </p>

  <p>
    <img alt="GitHub Pages" src="https://img.shields.io/badge/Live-GitHub%20Pages-181717?style=for-the-badge&logo=github">
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111">
    <img alt="Supabase" src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white">
  </p>
</div>

![Ryzera AI website preview](./og.png)

## About Ryzera AI

Ryzera AI helps local businesses reduce repetitive work, respond to customers faster, and keep important opportunities from falling through the cracks.

The website presents the company’s services, working principles, interactive demonstrations, process, pricing, and automation-review form in one clear experience. It is built by **Sadman Hossain Saad** for businesses in Austin, Central Texas, and beyond.

## What Ryzera AI builds

| Service | What it does | Intended outcome |
| --- | --- | --- |
| **Website assistants** | Answer approved questions, guide visitors, and hand important conversations to a person. | Fewer repeated questions |
| **Lead response systems** | Capture inquiries, confirm receipt, organize details, and alert the right person. | Faster first response |
| **Booking workflows** | Move customers toward the correct calendar, reservation, quote, or appointment path. | Less scheduling friction |
| **Operations automation** | Connect routine forms, email, spreadsheets, and CRM tasks into understandable workflows. | Less repetitive work |

## Interactive demonstrations

The live website includes three fictional, browser-based workflow demonstrations:

- **Home services** — follows a quote request from validation through organized follow-up.
- **Restaurants** — shows approved guest answers, routing, and human handoff.
- **Salons** — guides a service question toward the correct booking path.

Each demonstration exposes the steps, intended outcome, and built-in boundary. The examples use fictional data and do not claim to perform real customer operations.

## How the website works

```mermaid
flowchart LR
    visitor["Website visitor"] --> pages["Static HTML, CSS, and JavaScript"]
    pages --> demos["Interactive fictional demonstrations"]
    pages --> form["Automation-review form"]
    form --> checks["Browser validation and spam honeypot"]
    checks --> api["Supabase REST endpoint"]
    api --> table["automation_requests table"]
    policy["Row-level security"] --> api
    policy --> privacy["Public inserts allowed<br>Public reads blocked"]
```

The site has no framework, build pipeline, OpenAI dependency, or private server. GitHub Pages serves the static files, while Supabase stores automation-review requests.

## Built for trust

Ryzera AI’s public experience reflects four operating principles:

- **Approved knowledge** — customer-facing answers should come from information the business has reviewed.
- **Clear handoff** — unknown, sensitive, or important questions should move to a person.
- **Visible failures** — important workflows need alerts, ownership, and a recovery path.
- **Data restraint** — collect only what the workflow needs and keep access controlled.

The Supabase key used by the browser is a **publishable key**, not a secret service-role key. Database row-level security allows the public form to create requests while preventing public visitors from reading stored submissions.

## Technology

| Layer | Technology | Purpose |
| --- | --- | --- |
| Structure | HTML5 | Semantic page content and accessible forms |
| Presentation | CSS3 | Responsive layout, visual system, and restrained animation |
| Interaction | Vanilla JavaScript | Navigation, demonstrations, form validation, and submission |
| Data | Supabase REST | Secure storage for automation-review requests |
| Hosting | GitHub Pages | Fast, low-cost static deployment |

## Quick start

There are no packages to install and no build command.

### Option 1: Open directly

Clone the repository and open `index.html` in a browser.

```bash
git clone https://github.com/Saad-WorkSpace/ryzera-ai.git
cd ryzera-ai
```

### Option 2: Run a local static server

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Project structure

```text
ryzera-ai/
├── assets/        # Website imagery and supporting visual assets
├── app.js         # Demonstrations, navigation, and Supabase form submission
├── favicon.svg    # Ryzera AI browser and repository mark
├── index.html     # Complete website structure and content
├── og.png         # Social-sharing and README preview image
├── styles.css     # Responsive design system and animations
├── .nojekyll      # Keeps GitHub Pages in static-file mode
└── README.md      # Project overview and setup guide
```

## Supabase configuration

The public endpoint and publishable browser key are defined at the top of `app.js`.

When connecting a different Supabase project:

1. Create the `automation_requests` table.
2. Enable row-level security.
3. Grant public clients **insert-only** access.
4. Replace the endpoint and publishable key in `app.js`.
5. Test both a successful insert and a blocked public read before deployment.

> [!CAUTION]
> Never place a Supabase `service_role` key or any other private credential in this repository. Static website source is visible to every visitor.

## Deployment

GitHub Pages publishes the repository root from the `main` branch. A merge into `main` automatically updates the live site:

**[https://saad-workspace.github.io/ryzera-ai/](https://saad-workspace.github.io/ryzera-ai/)**

## Explore Ryzera AI

Visit the live site to run the demonstrations, review services and pricing, or submit an automation-review request:

### [Open Ryzera AI →](https://saad-workspace.github.io/ryzera-ai/)
