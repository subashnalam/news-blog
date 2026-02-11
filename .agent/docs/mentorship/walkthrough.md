# Project Overview & Manual Development Workflow

This guide provides a mental model of your project and a structured, manual process for building features. Since you're not in the mood for coding right now, use this to build a solid understanding of how everything fits together.

## 🏗️ Project Architecture: The "Golden Triangle"

Your project uses a modern "Monolith-First" architecture where the CMS and Frontend live in the same codebase.

```mermaid
graph TD
    A[Next.js 15 App Router] <--> B[PayloadCMS 3.0]
    B <--> C[SQLite / payload.db]
    A --"Server Components"--> B
    B --"Admin UI / Local API"--> A
```

### 1. The Frontend (Next.js 15)

- **Location**: `src/app/(frontend)`
- **Role**: Handles all user-facing pages, routing, and UI components.
- **Key Files**: `layout.tsx` (Global wrapper), `page.tsx` (Homepage), `[slug]/page.tsx` (Dynamic routes).
- **Style**: Standard CSS/Tailwind (if configured) + Next.js optimized components like `Image`.

### 2. The Headless CMS (PayloadCMS 3.0)

- **Location**: `src/collections` and `src/payload.config.ts`
- **Role**: Manages your data schema (Posts, Categories, Users) and provides the `/admin` dashboard.
- **Key Feature**: Unlike older versions, Payload 3.0 runs _inside_ Next.js. You don't need a separate server process.

### 3. The Database (SQLite)

- **Location**: `payload.db` (root)
- **Role**: A single file that stores all your CMS data. It's fast, portable, and requires zero setup.

---

## 🔄 Manual Development Workflow

When you're ready to add a feature (e.g., "Add a 'Trending' tag to posts"), follow these steps manually to ensure quality and understanding.

### Phase 1: Data Definition (The "Why")

1.  **Schema Update**: Modify the collection file in `src/collections`.
    - _Example_: In `Posts.ts`, add a `checkbox` field for `isTrending`.
2.  **Type Sync**: Run terminal command:
    ```bash
    npm run generate:types
    ```

    - This updates `src/payload-types.ts` so your code "knows" about the new field.

### Phase 2: Logic & Component (The "How")

1.  **Logic Extraction**: If the feature needs logic (e.g., "Only show tag if post is newer than 7 days"), add it to `src/app/(frontend)/utils.ts`.
2.  **UI Component**: Create or update a component in `src/app/(frontend)/components`.
    - _Tip_: Keep it "dumb"—just props and HTML.
3.  **Page Integration**: Update the dynamic page (e.g., `src/app/(frontend)/posts/[slug]/page.tsx`).
    - Fetch the data using the Local API (`getPayload`).
    - Pass the new field to your UI component.

### Phase 3: Manual Verification (The "What")

1.  **Admin Check**: Open `http://localhost:3000/admin`. Can you see the new field? Can you save data to it?
2.  **Frontend Check**: Open the site. Does the new UI element appear? Does it handle "missing data" gracefully?
3.  **Integrity Check**: Run linting manually:
    ```bash
    npm run lint
    ```

---

## 🛠️ How to Use Your Documentation

You have already set up excellent documentation. Here is how to use it daily:

- **[CODING_STANDARDS.md](file:///c:/Users/User/Downloads/Antigravity/News_blog/.agent/docs/CODING_STANDARDS.md)**: Open this when you are writing a component. Check the "Naming Conventions" and "Data Fetching" sections.
- **[ADRs](file:///c:/Users/User/Downloads/Antigravity/News_blog/.agent/docs/adr/)**: Read these to remember _why_ we chose SQLite over PostgreSQL or Next.js over a separate React SPA.
- **[SKILL.md](file:///c:/Users/User/Downloads/Antigravity/News_blog/.agent/skills/data-fetching-patterns/SKILL.md)**: Use the "Real-World Patterns" section at the bottom as a "cheat sheet" when writing Page components.

> [!TIP]
> **Manual over Automatic**: By manually running `lint` and `generate:types`, you see exactly what the machine is doing. This prevents "Black Box" development where you don't know why things break.
