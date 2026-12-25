# Neon: Corporate Export & Import Homepage

Responsive homepage with a small Node.js backend for enquiries.

**Live demo:** https://neon-homepage.onrender.com (may take a minute to wake; demo enquiries are not stored permanently)

## Run
Needs Node.js 18+. No packages to install.

    node server.js

Open http://localhost:3000

## Structure
- `public/` page, styles and script (section content is in the `S` array in `script.js`)
- `public/images/` logo and hero photos: `logo.png`, `sea.jpg`, `air.jpg`, `land.jpg`, `multi.jpg`
- `server.js` static server and `POST /api/enquiry`
- `data/enquiries.jsonl` saved enquiries (created on first submission, git-ignored)

## Sections
Header, hero, services, products, procurement, procurement network, documentation, customs, quality, supply chain, process, warehousing, buyers and suppliers, why Neon, feedback, enquiry, footer.

## Limitations
Enquiries are saved to a file; no email is sent. GitHub Pages cannot run the backend, so deploy to a Node host with persistent storage.
