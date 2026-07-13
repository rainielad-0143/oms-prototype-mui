# Project Context
_Last updated: 2026-07-13_

## Project
- **Name**: Team Titan
- **Type**: Web app
- **Stack**: Next.js 16 (App Router), React 19, TypeScript, MUI (Material UI) 9, Emotion, Tailwind CSS 4
- **Repo**: /mnt/d/Desktop/Codes/figma-mui test/test

## Team Config
- **Backlog**: none
- **Notion**: none
- **CI/CD**: none

## Deliverables
- Keep the Next.js + MUI implementation (`app/`, `lib/`) in sync with the evolving Figma-exported prototype in `prototype/Team_Titan_prototype`

## Current Phase
Prototype-to-MUI sync — MUI implementation exists (commit "Transformed prototype to MUI components"), now reconciling with latest prototype changes

## Key Constraints
- Do not rewrite the full project — update only affected areas
- Preserve existing architecture and reusable components (DRY)

## Agent Notes
- Design system: MUI (Material UI) v9 + Emotion
- Source of truth for UI: static HTML/CSS/JS prototype exported from Figma, under `prototype/Team_Titan_prototype`
- Migrated implementation lives under `app/` (and shared logic in `lib/`)
