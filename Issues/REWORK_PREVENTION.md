# Rework Prevention Log

## Purpose
Capture avoidable mistakes and attach a concrete prevention rule.

## Entries

### [RW-001] About/Contact cards rendered as vertical strips
- Date: 2026-02-11
- Issue: Content blocks looked misaligned and narrow.
- Root cause: Used unsupported classes (`col-span-7`, `col-span-6`, `col-span-5`) not defined in global grid utilities.
- Prevention rule: In frontend pages, only use defined grid utilities from `src/app/(frontend)/styles.css`.
- Guardrail check: Verify class list against utility definitions during review.
- Resolution: Replaced with supported spans (`col-span-8`, `col-span-4`, `col-span-12`).
- Files: `src/app/(frontend)/about/page.tsx`, `src/app/(frontend)/contact/page.tsx`

### [RW-002] Type-check command mismatch
- Date: 2026-02-11
- Issue: `npm run tsc -- --noEmit` failed.
- Root cause: No `tsc` script defined in `package.json`.
- Prevention rule: Use `npx tsc --noEmit` unless/until script is explicitly added.
- Guardrail check: Confirm scripts with `npm run` before standardizing commands.
