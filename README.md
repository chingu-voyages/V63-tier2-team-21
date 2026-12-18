<p align="center">
 <img src="./src\assets\EventFlow Flow Dots Logo.png" alt="EventFlow Logo" width="240" />
</p>

<p align="center">
  An app that takes an event organiser from an empty page to a checked-in guest list,
  and writes the promotional copy along the way.
</p>

<p align="center">
  Built during <a href="https://www.chingu.io/">Chingu Voyage 63</a> by Tier 2, Team 21.
</p>

<p align="center">
  <a href="https://event-planner-v63.netlify.app/">🚀 Live App</a>
  &nbsp; | &nbsp;
  <a href="https://github.com/chingu-voyages/V63-tier2-team-21">💻 Repository</a>
</p>

---

No account, no sign-up. Visitors start on the Home page and click **Log in as guest** (in the hero or header) to unlock the guest session and workspace; everything is saved in the browser on that device, and **Exit** ends the session and returns to Home.

## What it does

| Feature                  | Description                                                                                                                                                                                                                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Set up the event**     | Name, description, date, start and end time, venue, expected attendance, optional ticket price and optional registration link. A draft can be saved and picked up later.                                                                                  |
| **Promote it**           | Gemini drafts promotional copy from the real event details plus a short brief: target audience, purpose, tone and call to action. The draft lands in an editable box, and the app refuses to generate while event details are missing, naming which ones. |
| **Build the guest list** | Add, edit and remove attendees, with a running checked-in count in the header.                                                                                                                                                                            |
| **Check people in**      | One click per arrival, with a timestamp. A mistake can be undone.                                                                                                                                                                                         |

The AI runs server side in a Netlify Function, so the API key never reaches the browser.

## Screens

- **Home** introduces the app with a **Log in as guest** action, and once a guest session is active shows upcoming events, registered attendees and check-ins at a glance, with a search box for events by name.
- **Events** creates, lists and deletes events, and holds the promotional copy generator.
- **Attendees** adds, edits and removes guests and records check-ins.
- **Results** is where event metrics and the AI analysis belong.

## Tech Stack

| Layer              | Choice               |
| ------------------ | -------------------- |
| Framework          | React                |
| Build tool         | Vite                 |
| Language           | JavaScript           |
| Styling            | Tailwind CSS         |
| Routing            | React Router         |
| Serverless backend | Netlify Functions    |
| AI integration     | Gemini API           |
| Data persistence   | Browser localStorage |

## Project Setup

### Prerequisites

- Node.js (LTS version recommended)
- npm
- Git

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/chingu-voyages/V63-tier2-team-21.git
cd V63-tier2-team-21
npm install
```

### Run the Development Server

```bash
npm run dev
```

The app is served at the address printed in the terminal (usually `http://localhost:5173/`).

### Environment Variables

Copy `.env.example` to `.env` and add your own Gemini API key.

**Never commit `.env`**; it is listed in `.gitignore`.

### Running AI Features Locally

The AI features call a Netlify Function, which `npm run dev` does not serve on its own.

To test them locally, run the app through the Netlify CLI instead:

```bash
npm install -g netlify-cli
netlify dev
```

Make sure your local environment variable is configured as required by the Netlify Function. In the deployed app, the Gemini API key is set as an environment variable in the Netlify site settings, not in the repository.

## Available Scripts

| Command                     | Description                          |
| --------------------------- | ------------------------------------ |
| `npm run dev`               | Start the Vite development server    |
| `npm run build`             | Build the application for production |
| `npm run lint`              | Check code for linting issues        |
| `npm run preview`           | Preview the production build locally |
| `npx netlify deploy --prod` | Deploy to Netlify production         |

## Acknowledgement

EventFlow was created by Tier 2 Team 21 for Chingu Voyage 63.

## Team Members

- **Suelen Roberto — Product Owner:** [GitHub](https://github.com/robertosuelen) | [LinkedIn](https://linkedin.com/in/suelen-silvapm)
- **Christelle Nemb — Scrum Master:** [GitHub](https://github.com/pchristelle) | [LinkedIn](https://www.linkedin.com/in/christelle-nemb/)
- **Henrietta Dare — Developer:** [GitHub](https://github.com/Henrietta-Dare) | [LinkedIn](https://www.linkedin.com/in/henrietta-dare/)
- **Sandra Barbosa — Developer:** [GitHub](https://github.com/sandra395) | [LinkedIn](https://www.linkedin.com/in/sandragbarbosa)
- **Nandhini Ravichandran — Developer:** [GitHub](https://github.com/Nandhini0123) | [LinkedIn](https://www.linkedin.com/in/nan-ravi/)
