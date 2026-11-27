# Esraa Khaled — UI/UX Designer Portfolio

A modern, responsive personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero front-end frameworks).

## Project Structure

```text
.
├── index.html                  # Semantic HTML structure & all sections
├── style.css                   # Design tokens, Light/Dark themes, responsive layout
├── script.js                   # Centralized project data, interactivity & integration layers
├── README.md                   # Maintenance & backend configuration guide
└── images/
    └── projects/               # Project cover & gallery images
        ├── ifcc-cover.png
        ├── gig-dashboard-cover.png
        ├── caremark-cover.png
        ├── cosmetics-app-cover.png
        ├── fitness-website-cover.png
        ├── hotel-booking-cover.png
        └── eazimo-cover.png
```

---

## 1. Running the Website Locally

You can open `index.html` directly in your browser, or run a lightweight local HTTP server (recommended so `fetch` requests and relative paths behave identically to production):

### Using VS Code Live Server
1. Open this folder in Visual Studio Code.
2. Right-click `index.html` and choose **Open with Live Server**.

### Using Node.js
```bash
npx serve .
```

### Using Python
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

---

## 2. Replacing Project Images

All project cover images live inside `images/projects/`.

1. Save your real project cover image using the matching filename (for example, replace `images/projects/ifcc-cover.png`), **or** add a new file such as `images/projects/ifcc-v2.png` and update the `image` property in `PROJECTS_DATA` inside `script.js`.
2. To add multiple gallery screens to a project's Case Study modal, add image paths to that project's `gallery` array in `script.js`:
   ```js
   gallery: [
     'images/projects/ifcc-flow.png',
     'images/projects/ifcc-ui.png'
   ]
   ```

---

## 3. Adding New Projects & Updating Project Links

Open `script.js` and edit the `PROJECTS_DATA` array at the top of the file:

```js
{
  id: 'my-new-project',
  title: 'Project Title',
  category: 'Mobile Apps', // Options: 'Mobile Apps', 'Websites', 'Dashboards' (or an array for multi-platform)
  domainCategory: 'Fintech',
  projectType: 'Mobile Application',
  description: 'Short factual description of the project.',
  image: 'images/projects/my-new-project-cover.png',
  gallery: [],
  role: ['UX Research', 'User Flow', 'UI Design'],
  projectUrl: 'https://www.figma.com/...', // Leave '' if no public link exists
  projectUrlLabel: 'View on Figma',
  tools: ['Figma', 'FigJam'], // Optional: displayed only when non-empty
  featured: false, // Set true to display in the Featured Projects showcase
  caseStudy: {
    overview: '',
    problemStatement: '',
    uxResearch: '',
    userFlow: '',
    wireframes: '',
    finalUi: '',
    designDecisions: ''
  }
}
```

> **Note:** Empty fields in `caseStudy` and empty `tools` arrays are automatically hidden until you add content.

---

## 4. Changing Personal Information & Pricing

- **Personal bio, Education, Work Experience, Skills, Process, Services, and Contact details:** Edit the corresponding semantic `<section>` directly in `index.html`.
- **Pricing packages:** Update package names, starting prices, and feature lists inside `<section id="pricing">` in `index.html`.
- **CV Link:** Update the `href` on the **Download CV** button inside `<section id="contact">` in `index.html`.

---

## 5. Configuring the Testimonials & Client Review Backend (Email Moderation)

The front end validates and sanitizes guest review submissions and stays in a safe unconfigured state until a backend is connected.

### Recommended Architecture (Supabase + Edge Functions + Email Provider)
1. **Create a `reviews` table in Supabase:**
   ```sql
   create table public.reviews (
     id uuid primary key default gen_random_uuid(),
     client_name text not null,
     email text not null,
     project_name text not null,
     rating int not null check (rating between 1 and 5),
     feedback text not null,
     status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
     moderation_token uuid not null default gen_random_uuid(),
     created_at timestamptz not null default now()
   );

   alter table public.reviews enable row level security;

   -- Public visitors can ONLY read approved reviews (never expose email or moderation_token in your SELECT query)
   create policy "Public read approved reviews"
   on public.reviews for select
   to anon
   using (status = 'approved');
   ```
   > Create a database view or restrict column privileges so `anon` cannot query `email` or `moderation_token`.

2. **Create two Supabase Edge Functions (server-side only):**
   - `submit-review`: Validates input, enforces rate limits/CAPTCHA if desired, inserts row with `status = 'pending'` using the **server-side** `SUPABASE_SERVICE_ROLE_KEY`, and sends an email to Esraa containing signed **Approve** and **Reject** links:
     - `https://<your-project>.functions.supabase.co/moderate-review?token=<moderation_token>&action=approve`
     - `https://<your-project>.functions.supabase.co/moderate-review?token=<moderation_token>&action=reject`
   - `moderate-review`: Verifies the `moderation_token` server-side, updates `status` to `'approved'` or `'rejected'`, and returns a clean confirmation page.

3. **Connect `script.js`:**
   Update `REVIEWS_CONFIG` in `script.js`:
   ```js
   const REVIEWS_CONFIG = {
     enabled: true,
     supabaseUrl: 'https://YOUR_PROJECT_ID.supabase.co',
     supabaseAnonKey: 'YOUR_PUBLIC_ANON_KEY',
     submitEndpoint: 'https://YOUR_PROJECT_ID.functions.supabase.co/submit-review',
     rateLimitMs: 60000
   };
   ```
   **Security reminder:** Never put `SERVICE_ROLE_KEY` or email API keys in `script.js`.

---

## 6. Configuring Contact Form Email Delivery

By default, `CONTACT_CONFIG.enabled` is `false` so visitors are never misled into thinking a message was sent when no server endpoint is connected (they are offered a direct `mailto:` fallback).

To enable direct submission:
1. Create a form endpoint using **Formspree**, **Web3Forms**, or your own serverless function.
2. Update `CONTACT_CONFIG` in `script.js`:
   ```js
   const CONTACT_CONFIG = {
     enabled: true,
     endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
     fallbackEmail: 'eskhaled63@gmail.com'
   };
   ```
