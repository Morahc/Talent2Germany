# Knowledge Capture Interface

A **mobile-first knowledge capture app** for manufacturing technicians.  
Built with **React**, **TypeScript**, and **TailwindCSS**, this app allows technicians to **create, view, edit, and delete** knowledge entries, simulating interaction with a real backend via `json-server`.

## Tech Stack

- **React + TypeScript** (Vite setup)
- **TailwindCSS** for styling
- **json-server** for mock API
- **Playwright** for end-to-end testing

## Getting Started

Clone the repo and run `npm install` to install project packages, then run `npm run server`, this will start the json-server on port 5000 by default.

In a separate terminal, run `npm run dev` to start up application and for tests `npm run test:playwright`

### UI/UX Improvement ideas

For my UX improvement, I added an exit animation that slides deleted entries out of view, making it clearer when something is successfully added. Also added some hover animations on each entries to better highlight focus.

CTA are always easily accessible and quick to respond.
