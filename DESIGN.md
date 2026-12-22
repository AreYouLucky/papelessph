---
name: PapelessPH
description: A clear plastic envelope on ruled paper, with your nickname on the label.
colors:
  print-blue: "#1558ab"
  go-green: "#1f6b4c"
  envelope-blue: "#6fa9ec"
  note-yellow: "#ffe28a"
  coral-tab: "#ffb8a6"
  document-white: "#ffffff"
  film: "#dcebfa"
  film-soft: "#e8f2fc"
  film-deep: "#9cc7f2"
  rule-line: "#bdd3ea"
  paper-rule: "#c3d9ef"
  margin-red: "#f0988a"
  navy-ink: "#12355e"
  navy-soft: "#46617e"
  error-berry: "#b3261e"
typography:
  display:
    fontFamily: "Gabarito, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 10.8vw - 0.9rem, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Gabarito, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  name:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  control: "0.5rem"
  label: "0.6rem"
  envelope: "1.5rem"
spacing:
  rule: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.go-green}"
    textColor: "{colors.document-white}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1.25rem"
    height: "3rem"
  button-secondary:
    backgroundColor: "{colors.document-white}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1.25rem"
    height: "3rem"
  name-line:
    textColor: "{colors.print-blue}"
    typography: "{typography.name}"
    height: "4.25rem"
---

# Design System: PapelessPH

## Overview

**Creative North Star: "The Applicant's Envelope"**

PapelessPH opens with the clear plastic envelope people carry to a government office, lying on a sheet of ruled pad paper. Cody stands in it and asks one question. The visitor writes a nickname on the label, and the envelope snaps shut.

It is professional but cute. Cody supplies the cute part. The type and layout stay neat, because people need to trust the requirements.

**Key Characteristics:**
- One blue plastic envelope on white ruled paper.
- One question at a time.
- Green for the main action and the snap.
- The user's nickname is set in Print Blue, in the same face as the text around it.

**Status:** the welcome page (`/`), the paper list (`/papers`), the Continue list (`/continue`), each checklist (`/papers/[slug]`), the reminders page (`/reminders`), the About page (`/about`) and the not-found page all use this system.

## Colors

White paper, blue plastic, navy print and one green for action.

### Primary
- **Print Blue** (#1558ab): the user's nickname, conditional labels and focus rings.

### Secondary
- **Go Green** (#1f6b4c): the primary button, the snap, finished items and progress, the active writing line, caret and text selection. Text on it is white. It is the same green as the logo.
- **Envelope Blue** (about #6fa9ec): how the layered film looks over white. Use it only for the envelope.

### Tertiary
- **Note Yellow** (#ffe28a): reminder panels and "I-confirm muna" tags.
- **Margin Red** (#f0988a): the margin line on ruled paper only.

### Neutral
- **Document White** (#ffffff): the paper, panels and fields.
- **Film** (#dcebfa), **Film Soft** (#e8f2fc), **Film Deep** (#9cc7f2): page background on inner pages, hover, and progress fill.
- **Navy Ink** (#12355e) and **Navy Soft** (#46617e): main and secondary text.
- **Paper Rule** (#c3d9ef): the ruling on the page. **Rule Line** (#bdd3ea): panel borders and dividers.
- **Error Berry** (#b3261e): error text and error lines.

### Named Rules
**The One Accent Rule.** Go Green marks the primary action, the snap, the line being written on and anything finished. Do not add a second bright accent.

**The Locked Cody Rule.** Cody and the logo keep their own brown, cream, mint and peach. Never recolour them to match the page.

## Typography

**Display:** Gabarito. **Body:** Hanken Grotesk.

### Hierarchy
- **Display** (800, 1.3rem to 2.6rem, 1.1): the welcome question and greeting.
- **Title** (800, 1.875rem): headings on inner pages.
- **Body** (400, 1.125rem): explanations, up to about 60 characters per line.
- **Name** (700, 1.75rem on the writing line, heading size in headings): the visitor's own nickname, in Print Blue.

### Named Rules
**The Blue Name Rule.** The nickname is set apart by colour, never by a different typeface.

## Layout

The welcome page is one centred envelope, up to 44rem wide, and the paper list uses the same envelope at 62rem, on paper ruled every 3rem below the 4.75rem header. The red margin line shows from 60rem wide, where the envelope does not cover it. Screens under 43rem high use a smaller Cody so the button stays in the first view. Inner pages use a 64rem column.

## Elevation & Depth

Depth comes from the envelope's physical layers. Inner pages are flat.

### Shadow Vocabulary
- **Envelope** (`0 1rem 2.2rem rgb(9 45 92 / 0.22)`): the envelope lying on the paper.
- **Label** (`0 0.4rem 1.1rem rgb(9 45 92 / 0.22)`): the label on the envelope.

### Named Rules
**The Glare Behind Rule.** Plastic glare sits on the back film. It never crosses text.

## Shapes

The envelope is rounded at the flap and base (1.5rem), with a dashed heat seal inside its edge. The label uses 0.6rem, buttons and fields 0.5rem.

## Components

### Buttons
Plain and solid, 3rem high, Gabarito 700. Primary is Go Green with white text, lighter on hover (#27805b) and darker when pressed (#17543b). Secondary is white with a 2px navy outline and a pale blue hover. Focus is a 3px Print Blue ring.

### Name line
A 3px navy line to write on, not a box. Focus turns it Go Green. An error turns it Error Berry, with the message below in space that is always reserved, so the button does not jump.

### Paper list
An index, not cards. Each category has a 2px navy line, its name at left (11rem) and its papers at right. On phones the name sits above. A row shows the paper name, one plain sentence, the agency and an arrow, and the whole row is the link. A box at left picks the paper, so several can be added at once. Papers already added show a plain green check.

### Papers and Continue tabs
Two divider tabs across the top of the sheet. The open one is white and joined to the sheet, the other is Film. A green count shows how many papers are in progress.

### Continue list
Papers in progress, then finished ones. Each row has a green check to finish it and a berry trash to erase it. Erasing always offers an undo, never a confirm popup.

### Sheet bar
A navy bar that stays at the bottom of the screen while papers are picked, or after one is erased. One short line and one button.

### Category tabs
Plain bold text, 2.75rem high. The chosen one is white on navy. On phones they swipe in one row. The kinds of application on a checklist always wrap, so none is hidden.

### Checklist
The same index layout. Fee, time and place come first in one row, then what is needed, what applies only to some people, the steps, what to confirm, and the reminder. Ticked boxes (1.6rem) fill Go Green. Progress stays beside the list on wide screens. When everything is ticked, Cody cheers beside a tilted green "KUMPLETO!" stamp.

### Names under browser translation
Paper names, agency names and the visitor's nickname carry `translate="no"`, so a translated page never shows Pag-IBIG as "Love".

### Footer
A white strip under the paper on every page, with two plain links: About and Buy me a coffee. The green coffee button appears only on the About page.

### Links and calls
Websites named in a step, hint or place are Print Blue, bold and underlined, and open in a new tab. Each checklist has one outlined button with a phone icon to call the office that issues the paper.

### Reminders
The same index layout: upcoming, finished, notifications, then the visitor's data. Cody holds the bell. A row shows the title, the date and time, the note, and its actions as text links. The form opens in place, never in a popup.

### Envelope (signature)
Back film, Cody, front film, then the label and snap on the outside. On submit, Cody drops in, the flap folds over and the snap closes in about 0.76 seconds, then the papers page opens. With reduced motion the page opens at once.

## Do's and Don'ts

### Do:
- **Do** keep each page to one clear question or task.
- **Do** keep requirement text navy on white.
- **Do** keep unconfirmed details marked "I-confirm muna".

### Don't:
- **Don't** make it look like a children's app: no pastel dots, bubbly outlines or bouncing text.
- **Don't** make it look like an official government portal: no seals, crests or agency branding.
- **Don't** use emoji as icons in redesigned pages.
- **Don't** write jokes or slang in paper descriptions. One plain sentence on what the paper is for.
- **Don't** use hard offset shadows on buttons.
