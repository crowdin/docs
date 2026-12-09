# Product

## Register

product

## Users

People who already work in Crowdin or are about to: localization managers setting up projects and workflows, developers wiring up integrations, the API, CLI and Crowdin Apps, translators and proofreaders learning the editor, and Enterprise admins managing teams and vendors. They arrive mid-task, usually from a link inside the Crowdin app, a search result, or the in-app help iframe, with one concrete question ("how do I configure this workflow step?", "what does this API field accept?"). Many read in English as a second language, and a large share read a localized version of the docs.

## Product Purpose

Crowdin Docs (support.crowdin.com) is the reference and how-to layer for Crowdin, Crowdin Enterprise and the Developer Portal, including the REST/GraphQL API reference. It exists so users can find a precise answer quickly and get back to work. Success: the answer is found through search or navigation in seconds, long articles stay comfortable to read, and moving between the app and the docs feels like staying inside the same product.

## Brand Personality

Precise, calm, expert. The docs speak with the quiet confidence of a tool that knows its domain: no hype, no decoration, no shouting. The interface steps back so the content, screenshots and code carry the page. Emotional goal: "I'm in the right place and this is trustworthy", the same feeling as working inside the Crowdin app itself.

## Anti-references

- Default Starlight / Docusaurus template look: anything that makes the site read as an unmodified docs theme.
- Marketing landing-page tropes: gradients, aurora / northern-lights blobs, glassmorphism, decorative glow effects.
- The legacy Material-green Crowdin palette (#43A047 accent, blue-tinted grays): the old brand the product has moved away from.

## Design Principles

1. **Docs are part of the product.** The Crowdin app (built on the Raven design system) is the reference. Same tokens, same surfaces, same controls; a user switching between app and docs should not notice a seam.
2. **Content first, chrome second.** Navigation, header and decoration recede; article text, screenshots, tables and code get the contrast and the space.
3. **Pick from the system, don't invent.** Every color, size, radius, shadow and z-index comes from a Raven token. A missing value is a token request, not a one-off.
4. **Calm confidence over emphasis.** Hierarchy comes from typography and spacing, not from color. Color is reserved for meaning: status, alerts, the current location.
5. **Fast to the answer.** Search and wayfinding (topic switcher, sidebar, on-page TOC) are always one step away and never compete with the content.

## Accessibility & Inclusion

WCAG 2.1 AA across the site: text contrast at least 4.5:1 (3:1 for large text), visible focus states, full keyboard navigation for header menus, sidebar and search, and a `prefers-reduced-motion` alternative for every animation. Both light and dark themes must meet AA independently. Layouts must hold up for long localized strings (German, Portuguese) and for CJK and RTL-adjacent content.
