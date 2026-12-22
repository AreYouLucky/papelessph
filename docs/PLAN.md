# PapelessPH plan

**Goal:** help Filipinos prepare for government papers without the stress. Cute, fast, no account.

## User flow
1. Cody the mascot waves and asks for a nickname.
2. The user picks one or more papers. Picked papers wait in the Continue tab, where they can be finished or erased.
3. They get a tickable checklist with steps, fee and sources.
4. They can set a reminder, which pops up on the site when it is due.

## Phases
- [x] Phase 1: gather requirements ([REQUIREMENTS.md](REQUIREMENTS.md))
- [x] Phase 2: website, mascot, checklists, reminders
- [ ] Phase 3 ideas: more papers (UMID, Mayor's Permit), English toggle, installable app

## Data
- Paper content lives in `data/papers.ts` (types in `data/types.ts`). Write links as `[text](url)`.
- Phone numbers of the issuing agencies live in `data/contacts.ts`.
- After editing it, run `npm run docs:requirements` to refresh the MD.
- Update `lastChecked` only after re-reading the source.

## Browser storage
Everything personal stays in the user's browser. Nothing is sent to a server.

| Key | Content |
|---|---|
| `papeless:nickname` | Nickname |
| `papeless:progress` | Papers in Continue: chosen type, ticked items and finished state |
| `papeless:reminders` | Reminders with time, note, snooze and done state |

## Known limits
- Reminders pop up only while the site is open. Missed ones show on the next visit. "Add to calendar" covers the rest.
- Clearing browser data, or switching device, loses progress.

## Out of scope
Accounts, a database, push notifications, and applying to agencies on the user's behalf.
