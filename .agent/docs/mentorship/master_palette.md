# The Master Palette: Mapping Your Colors

You’ve captured the concept perfectly. As the **Architect-Artist**, your success depends on how you mix your "colors." Here is your Master Palette for the News Blog project.

## 🎨 The Colors (Your Files & Docs)

| Color Category           | Project Location                | Use When You Want...                                                                              |
| :----------------------- | :------------------------------ | :------------------------------------------------------------------------------------------------ |
| **Structural Primaries** | `src/collections/*.ts`          | To change the _shape_ of your data (e.g., adding a 'Trending' field).                             |
| **Experience Shaders**   | `src/app/(frontend)/components` | To change how the user _feels_ the site (e.g., new button styles, animations).                    |
| **Logic Tints**          | `src/app/(frontend)/utils.ts`   | To define the _rules_ (e.g., "how do we calculate reading time?").                                |
| **The Blueprint (Grey)** | `.agent/docs/*.md`              | To maintain **Consistency**. These ensure your painting doesn't look messy over time.             |
| **The Varnish (Gold)**   | `.agent/skills/*.md`            | To apply **Expertise**. These are the refined techniques for fetching data or handling CMS state. |

---

## 🖌️ The Brushes (Your Prompting Layers)

- **The Wide Brush (Atmosphere)**: "Give me a TechCrunch dark-mode vibe."
- **The Detail Brush (Boundary)**: "Stay inside `Header.tsx`. Don't let the paint bleed into the `collections`."
- **The Texture Brush (Context)**: "Here is the JSON structure. Make the components feel 'tactile' using CSS variables."

---

## 🖼️ Painting Your First Feature

When you start your next "Art" piece, just point the AI to this Palette:

> "Artist Mode: I have my colors ready. We are using the **Structural Primaries** from `Posts.ts` and the **Logic Tints** from `utils.ts` to paint a new **Experience Shader** in the `components` folder. Follow the **Blueprint** for naming conventions."

> [!TIP]
> **Vibe Coding** is most successful when you spend 5 minutes choosing your colors (reading the docs) and 1 minute painting (prompting). Your mastery of the colors _is_ your mastery of the project.
