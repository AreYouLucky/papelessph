# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary (confirmed):** Filipino first-timers, such as fresh graduates and first-time jobseekers, getting their first IDs, clearances and exam applications, mostly on a phone. Their job: find out what a paper requires, gather everything, and go to the office prepared.

Other adults also use the same checklists, for example for passport renewal or a parent's senior citizen ID. They are served, but first-timers get priority when needs conflict.

## Product Purpose

PapelessPH helps people prepare for Philippine government papers. It asks for a nickname, asks which paper is needed, then gives a tickable checklist with steps, fee and sources. Users can set reminders for their schedule.

Success means a first-timer arrives at the office with complete requirements. This is not measured today: there is no analytics.

## Positioning

A friendly companion, not another requirements article (confirmed). Cody the mascot greets users by nickname, stays with them through the checklist, celebrates when it is complete, and reminds them about their schedule.

## Operating Context

- Users move between the site, agency portals (such as passport.gov.ph, LERIS and the NBI portal), physical documents, photocopies and office visits. A checklist may take days or weeks to finish, so returning to saved progress is a normal path.
- First-timers often need one paper to get another. The First-Time Jobseeker Certificate can waive fees for several others under RA 11261.
- Requirements change, and LGU-issued papers differ by city and barangay.

## Capabilities and Constraints

**Works today**
- 30 papers in 8 categories, with search, category filters and variants such as new or renewal.
- Pick several papers at once and keep them in a Continue tab, where each can be marked finished or erased with undo.
- Checklists with saved progress. Conditional requirements are shown separately and not counted.
- Reminders with popup, snooze, optional browser notification and calendar download.
- Delete-all-data action.
- About page, and a Buy Me a Coffee link in the footer and on the About page.

**Current limits**
- Reminders pop up only while the site is open. Missed ones appear on the next visit.
- Progress stays in one browser and does not sync across devices.
- The site gives guidance only. It does not submit applications and is not a government website.

**Current implementation choices (not locked)**
- No account or backend; personal data stays in localStorage. Intended host is Vercel Hobby, which is for non-commercial use.
- Taglish copy.
- Every paper shows sources, a last-checked date and a reminder to confirm with the agency.

**Terminology:** the product says "papel" or "papers" for all documents, IDs and exams. "I-confirm muna" marks a requirement not confirmed on an official source.

**Undecided:** custom domain, analytics, monetization beyond the coffee link, an English option, and who re-checks requirements and how often. A separate site, papelesph.com, covers similar topics under a similar name.

## Brand Commitments

Confirmed as permanent:
- The name **PapelessPH**.
- **Cody**, the paper mascot (`components/Mascot.tsx`).
- The logo: a paper with a folded corner and a green check mark. No face, so it stays separate from Cody (`public/brand/`, `components/Logo.tsx`).

## Evidence on Hand

- Paper content and sources: `data/papers.ts`, published as `docs/REQUIREMENTS.md`. Last checked 2026-12-22.
- Source quality varies. NBI, BIR, SSS, PhilHealth, PRC, DTI and several city pages were read directly. PSA, DFA, LTO, CSC, NAPOLCOM, TESDA and Supreme Court details came from search excerpts because those sites block automated reading. Pag-IBIG details and some fees came from guides or news.
- There are no testimonials, user numbers, press, partnerships or agency endorsements. Do not invent or imply any.

## Product Principles

1. **First-timer first.** Assume the user has never done this. Explain unfamiliar terms and say what to do next.
2. **Companion, not article.** Respond to where the user is in their preparation instead of only presenting information.
3. **Complete before cute.** Charm never hides, delays or softens a requirement, fee or deadline.
4. **Say what is uncertain.** An unconfirmed detail is labelled, never presented as fact.
5. **Easy to come back to.** Preparation takes days, so returning users should land close to where they stopped.

## Accessibility & Inclusion

No formal standard has been chosen. The current build supports keyboard use, visible focus, reduced motion, and phone widths from 320px.
