# The Artist-Architect Anchor Sheet

This is your mission-critical reference guide. When a task feels too complex or you lose your flow, return here to ground yourself in your **Persona**, your **Palette**, and your **Pipeline**.

## 🛡️ Pillar 1: Your Persona

You are the **Artist-Architect**.

- You do not "code"—you **orchestrate**.
- You use your DevOps background to set the **Infrastructure Boundaries** so the AI can safely **Paint the UI**.

## 🎨 Pillar 2: The Master Palette (Your Colors)

| Color          | Folder Path                      | Purpose                                     |
| :------------- | :------------------------------- | :------------------------------------------ |
| **Primaries**  | `src/collections/`               | Data Schema (The "Source of Truth").        |
| **Shaders**    | `src/app/(frontend)/components/` | UI Components (The "Vibe").                 |
| **Tints**      | `src/app/(frontend)/utils/`      | Business Logic (The "Rules").               |
| **Blueprints** | `.agent/docs/`                   | Coding Standards & ADRs (The "Safety Doc"). |

## 🚀 Pillar 3: The ABCD Prompting Pipeline

When prompting, treat it like a **Deployment Spec**:

1.  **Atmosphere**: Set the quality/SLA (e.g., "Premium TechCrunch dark-mode").
2.  **Boundary**: Define the Namespace (e.g., "Whitelist: Components; Blacklist: Collections").
3.  **Context**: Provide the Spec (e.g., "Use the `Post` type; here is the data schema").
4.  **Definition**: Map the Stages (e.g., "Stage 1: Analyze. Stage 2: UI implementation").

## 🚧 Pillar 4: The Guardrails

- **Boundaries (Where)**: Namespaces/RBAC. Keeps AI in the right files.
- **Constraints (How)**: Linting/Specs. Keeps code clean (e.g., "Server Components only").
- **Guardrails (The Result)**: OPA-like Safety. Prevents system catastrophe.

## 🔄 Pillar 5: The UI-Only Workflow

To add features without risk:

1.  **Extract**: Identify existing data in `collections`.
2.  **Transform**: Write logic in `utils.ts` to "shape" that data for the UI.
3.  **Implement**: Build the UI component in isolation.
4.  **Connect**: Inject it into the Page. **Never touch the Database core for a UI need.**

---

## 💎 The "Emergency" Anchor Prompt

If a task is spiraling out of control, stop and send this:

> "Reset. Grounding in **Artist-Architect** persona. Let's look at the **Master Palette**. We are working with **Shaders** only. What is the current **Boundary** and why are we hitting a **Constraint**? Analyze before acting."

> [!IMPORTANT]
> Mastery comes from **Preparation**. Spend 10% of your time defining the ABCD pipeline, and the AI will deliver 100% of the result with 0% of the frustration.
