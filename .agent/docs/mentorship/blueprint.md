# Architectural Blueprint: UI-Only Development & Prompt Artistry

As a Senior Architect, I've designed this blueprint to separate your "Infrastructure" (Payload/SQLite) from your "Experience" (Next.js UI). This allows you to iterate on design with zero risk to your data integrity.

## 1. The "UI-Only" Efficiency Loop

To add features like a "Sticky Sidebar", "Masonry Grid", or "Read Time Progress Bar" without touching the CMS:

### The "Shadow Data" Pattern

- **Concept**: Instead of adding fields to Payload, use existing ones and derive data in the frontend.
- **Workflow**:
  1. **The Contract**: Identify common fields (`content.root.children`, `publishedAt`, `category`).
  2. **The Transform**: In `src/app/(frontend)/utils.ts`, write a pure function to extract what you need (e.g., `calculateReadTime(content)`).
  3. **The Shell**: Build a "Presentational Component" that only accepts these derived values.
  4. **The Connect**: In your Page component, wrap the fetching in a `try/catch` and pass the transformed data to the Shell.

### Why this is Efficient:

- **Zero Migrations**: You never have to touch SQLite.
- **Fast Reverts**: If you don't like the UI change, you just delete the component.
- **Type Safety**: You use the existing `payload-types.ts` without modifying them.

---

## 2. Gemini Prompt Artistry: Mastery of the Loop

Gemini models thrive on **Structure + Intent + Constraint**. Stop "engineering" prompts; start "painting" architecture.

### The "A-B-C-D" Prompting Framework

| Element        | Description                               | Example for News Blog                                                                             |
| :------------- | :---------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **A**tmosphere | Set the aesthetic vibe and premium level. | "Think TechCrunch 2026: glassmorphism, micro-interactions, high-contrast layouts."                |
| **B**oundary   | Tell the AI exactly where to STOP.        | "DO NOT touch `src/collections`. ONLY work within `src/app/(frontend)/components`."               |
| **C**ontext    | Inject the data schema directly.          | "The post data follows the `Post` type from `@/payload-types`. Use `content.root` for body text." |
| **D**efinition | Define the 'Loop' of the task.            | "Step 1: Utility analysis. Step 2: Component design. Step 3: Page integration."                   |

### Prompt Loop Example: "The Precision Refactor"

If you want to add a feature, use this loop structure:

> **Phase 1: Discovery**
> "Analyze `src/app/(frontend)/page.tsx`. Without changing the data fetch, identify how we can inject a 'Hero Gradient' that adapts based on the `Category` color. Just explain the architecture."
>
> **Phase 2: Component Art**
> "Now, based on that architecture, create `HeroGradient.tsx`. Use Tailwind. It must be a Server Component. NO client-side state. Constraint: The gradient must be generated server-side using CSS variables."

### Expert Tip: Negative Constraints

Gemini is very good at following "DO NOT" lists. Always include:

- "DO NOT use `any`."
- "DO NOT add new dependencies unless I approve."
- "DO NOT modify `payload.config.ts`."
