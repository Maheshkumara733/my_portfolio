# Maheshkumara M P — Portfolio

Personal developer portfolio built with **React + Vite**, plain CSS (no UI framework) and a hand-drawn, animated SVG developer character.

## Run it

```bash
npm install      # first time only
npm run dev      # start locally → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node.js 20.19+ (or 22.12+).

## Edit your content (no component changes needed)

| What | File |
|---|---|
| Name, title, email, phone, LinkedIn, **GitHub**, resume link, location | `src/data/personalInfo.js` |
| Projects (description, role, tech, features, screenshots) | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Experience & education | `src/data/experience.js` |
| Navigation | `src/data/navigation.js` |
| Colours, fonts, spacing (light & dark themes) | `src/styles/variables.css` |

**Add app screenshots:** put images in `public/projects/` and list them in a project's `images` array, e.g. `images: ['/projects/coco-1.png']`. The first image becomes the card cover; the rest appear as a gallery in the details popup.

**Resume:** replace `public/resume/Maheshkumara_MP_Resume.pdf` with your latest PDF (keep the name, or update `resumeUrl`).

**Contact form:** by default it validates input and opens the visitor's email app with the message filled in. To send directly from the page, set `contactConfig.formEndpoint` in `personalInfo.js` to a form service URL (e.g. Formspree) that accepts JSON POSTs.

## The animated character

`src/components/character/`
- `DevCharacter.jsx` — the SVG scene (developer, desk, laptop, mug, shelf)
- `useCharacterScript.js` — the loop: idle → walk to desk → sit & type → stand → walk back (timings and speech bubbles live here)
- `useLookAt.js` — head and eyes follow the cursor (or touch)
- `DevCharacter.css` — poses and animations (walking, typing, blinking, breathing, waving)

Click the character to make him wave. With "reduce motion" turned on in the OS, he stays seated at the desk.

## Structure

```
src/
  components/
    common/     Button, Badge, SectionHeading, Reveal, ThemeToggle, ScrollToTop, icons
    layout/     Navbar, Footer
    home/       Hero
    character/  animated developer
    about/      About, Experience timeline + education
    skills/     Skills
    projects/   Filter, cards, details modal, placeholder phone visuals
    contact/    Contact panel, form, social links
  data/         all content
  hooks/        useTheme, useScrollAnimation, useActiveSection, useTypingText, usePrefersReducedMotion
  styles/       variables, global, typography, animations, responsive
```

## Deploy

`npm run build` and upload the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, AWS S3 + CloudFront, Firebase Hosting).
