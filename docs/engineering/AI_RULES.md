# AvioBus AI Engineering Rules

## Purpose

These rules govern the use of AI coding and development agents
within the AvioBus project.

## 1. Architecture

- Do not introduce architectural changes without explaining the reason.
- Prefer existing dependencies and patterns before adding new ones.
- Do not create unnecessary abstractions.
- Keep the monorepo structure intact.
- The root pnpm workspace is the single workspace authority.

## 2. Dependencies

- Do not install a dependency without explaining why it is needed.
- Prefer mature, well-maintained libraries.
- Avoid duplicate libraries that solve the same problem.
- Keep dependency versions reproducible.

## 3. Aviation Knowledge

- Never invent aviation technical information.
- Technical claims must ultimately be traceable to an appropriate source.
- Clearly distinguish verified technical information from assumptions,
  interpretations, demonstrations, and educational simplifications.
- Do not present generated information as aircraft-specific fact without
  verification.

## 4. A320 Content

- A320-specific content will be developed as a structured knowledge model.
- Do not hard-code large amounts of aircraft knowledge directly into UI components.
- Aircraft systems, components, relationships, and sources should remain
  separate from presentation logic.

## 5. UI / UX

- AvioBus should feel like an engineering platform, not an airline website.
- Animation must communicate information or improve navigation.
- Avoid decorative animation without a purpose.
- Maintain accessibility and responsive behavior.

## 6. Code Quality

- TypeScript should remain type-safe.
- Prefer small, understandable components.
- Avoid unnecessary client components.
- Keep business logic out of presentation components when practical.

## 7. Security

- Never commit secrets.
- Never place credentials in source code.
- Do not disable security controls merely to make development easier.
- Review dependency build-script approvals carefully.

## 8. Documentation

Important architectural decisions must be documented.

When a major architectural decision is made, create an ADR in:

`docs/decisions/`

## 9. AI Behavior

AI agents must:

1. Inspect existing code before modifying it.
2. Explain significant changes.
3. Avoid unrelated modifications.
4. Run appropriate checks after changes.
5. Never silently replace established architecture.
6. Prefer the smallest correct change.
