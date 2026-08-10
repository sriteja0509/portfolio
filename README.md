# Alex Rivera — Personal Portfolio

Assignment 1 | Technologies: HTML5 & CSS3 (no frameworks, no preprocessors)

## Files

- index.html — main HTML document
- style.css  — external stylesheet (only CSS file)

## How to Run

Open index.html in any modern browser. No build step needed.

## Sections

1. Hero / Introduction — name, role, bio, CTA buttons
2. About — bio text, personal details table, stat cards
3. Skills — progress bar groups (Front-End, Back-End, Tools)
4. Projects — 3 project cards with tech tags and links
5. Contact — contact info list and a full contact form

## Layout Choices

CSS Grid is used for 2D layouts: hero (text + avatar), about (bio + stats),
skills grid (3 columns), projects grid (3 columns), contact (info + form).

Flexbox is used for 1D layouts: nav links row, hero button row, footer row,
project links row, tech pill wrap, contact list.

## Responsive Breakpoints

- Tablet  <= 768px: single-column stacking, smaller avatar
- Mobile  <= 480px: full-width buttons, reduced spacing

## Animations

- fadeIn on hero section load (subtle, one-time)
- fillBar on skill progress bars (triggered on load)
- Hover: translateY lift on cards and buttons
- prefers-reduced-motion: all animations disabled for accessibility
