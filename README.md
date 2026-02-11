# 🚀 Modern News Blog Engine

**Project Status: MVP** 🏗️

A high-performance, visually stunning news engine built with a **Vibe Coding** philosophy. Inspired by professional news outlets like TechCrunch, this platform combines a seamless editorial experience with a premium, responsive frontend.

---

## ✨ Project Origin: Vibe Coding

This project was built entirely using **Vibe Coding** – a development flow focused on intent and high-level architecture rather than manual boilerplate.

### 🤖 Powered By:

- **Assistant Tools:** Antigravity, OpenAICodex
- **Core Models:**
  - Gemini 3 Flash
  - Claude Sonnet 4.5
  - OpenAI GPT 5.3 Codex

---

## 🔥 Key Features

- **Dynamic Lead Stories:** Intelligent Hero system with automated rotation and fallbacks.
- **Rich Aesthetics:** Premium UI featuring glassmorphism, fluid gradients, and responsive layouts.
- **Headless Power:** Fully managed via Payload CMS v3 (Beta) with a lightning-fast SQLite backend.
- **SEO Optimized:** Automated sitemaps, robots.txt, and per-post SEO overrides.
- **Typesafe Core:** Built from the ground up with TypeScript for maximum reliability.
- **Pro Testing Suite:** Complete coverage with Vitest (integration) and Playwright (E2E).

---

## 💻 Tech Stack

- **Frontend:** [Next.js 15](https://nextjs.org/) (App Router, Server Components)
- **CMS:** [Payload CMS v3](https://payloadcms.com/)
- **Database:** SQLite
- **Styling:** Vanilla CSS with modern Design Tokens
- **Testing:** [Vitest](https://vitest.dev/) & [Playwright](https://playwright.dev/)

---

## 🛠️ Quick Start

### 1. Prerequisite

Ensure you have **Node.js 20+** and **pnpm** installed.

### 2. Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd news-blog

# Copy environment variables
cp .env.example .env

# Install dependencies
pnpm install
```

### 3. Development

```bash
# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site, and [http://localhost:3000/admin](http://localhost:3000/admin) to access the dashboard.

---

## 🧪 Testing

We believe in reliable code. Our testing suite includes:

```bash
# Run integration tests
npm run test:int

# Run E2E tests (ensure dev server is running)
npm run test:e2e
```

---

## 📄 License

MIT
