# Flipbook · Abhishek Pandey

Charcoal and cream with brass details. A suspended cord switches the lights and a ring-bound card flips through roles. Colored doors reveal groups of skills. Projects collect in a paper stack.

## Reference notes

`ref/WhatsApp Video 2026-12-21 at 5.00.50 PM.mp4`: the role flips on a ring-bound card, a cord switches the lights, doors open into rooms for each kind of work, a "Let's go back in time" story runs on a rolling year, and the page closes with "Got a project? Let's build it together." This version uses Abhishek's own photos and live captures of all three projects. The video is not a runtime dependency.

## Status

### Done

- **Hero:** greeting, flipping role card, pull-cord light switch, cut-out portrait and a "My story" sticker that jumps to the story section.
- **Navigation:** a local time and date pill on wide screens (1400px and up), matching the reference.
- **Doors to rooms:** each door swings open and zooms into an arch-shaped room in the door's colour. The room shows that skill group and the projects built with it, and each project opens its detail dialog. "Back to the doors" or Escape returns, and focus goes back to the same door. With reduced motion, the room opens without the animation.
- **My story:** "Let's go back in time." with a sticky rolling year, the date range and an `01 / 05` progress bar that follows scrolling. Projects, the internship and the degree are ordered newest first and built from the data file, so nothing is entered twice.
- **Contact:** "Got a project? Let's build it together." with Email me and résumé buttons, plus a footer with Explore, Connect and Contact columns and a copy-email button.
- **GitHub projects (added 22 Dec 2026):** the three résumé projects stay in the main stack. Below it, a **More from GitHub** shelf shows Clear Air Window, Sword Swarm, Transcripto, EchoVerse and MeterFlow. Each card opens the same detail dialog with the live site and the source. An **Earlier builds** list links Weather App, Mess Management, Amazing Cart and DSA in C++, followed by a link to every repository. The new projects also appear in the matching door rooms and in the story, which now has 10 entries.
- Each description and work bullet restates that repository's README. Dates follow GitHub activity (creation to last push). Screenshots are 1440 × 900 captures of the live sites. MeterFlow uses the dashboard screenshot from its repository instead, because the live site opens on a login form. Each image has a `.webp.json` file recording its source.
- Checked at 1440px and 390px, in both the dark and light themes, with no horizontal overflow and no console errors.

### Remaining

- Optional data in `src/data/portfolio.js`: the research paper URL, the Sophix repository, role titles for Smart App Builder and CloudDrive, and `seo.siteUrl`.
- Refresh `public/images/portfolio.jpg` (the social preview) if the hero changes.
- The reference's "Remote-first, worldwide" and "Available for work" labels were left out because the résumé doesn't state them. Add them to the data file if they're true.
- **Sword Swarm has no screenshot** (no image in the repository, no live site), so it uses a lettered cover. Add `public/images/sword-swarm.webp` and set `image` in the data file to replace it. Deploying it over HTTPS would also give it a live link.
- To feature a GitHub project in the main stack, delete its `featured: false` line. To hide one, remove its entry. If you change the order, update `doorProjects`, which refers to projects by position.
- Skills used only in GitHub projects (Three.js, MediaPipe, Clerk, AssemblyAI, Razorpay, Zustand, Supabase) appear on their project cards but not in the skill doors, which follow the résumé. Add them to `skills` if you want them listed.
- Check the GitHub-derived dates. If a project started before its repository was created, change `dates`.
- Rooms show project cards. The reference uses phone mock-ups, which would need mobile screenshots of each app.
- Run Lighthouse again after deploying, and deploy to Vercel.

## Local preview

Use Node 22.12+ or Node 24. Run these in this directory.

```sh
npm ci
npm run dev -- --port 5174
```

For a production build, run `npm run build` and then `npm run preview`. Vercel can deploy this folder alone. Choose Vite as the preset with `dist` as the output.

## Content

Edit `src/data/portfolio.js`. The résumé PDF lives at this folder’s root. Personal and project images live under `public/images`. Refresh `portfolio.jpg` when the hero changes.

A direct research paper URL and the Sophix repository are optional. The Smart App Builder and CloudDrive descriptions use contributions in place of unconfirmed role titles. Empty fields are marked in the data file. `seo.siteUrl` can supply a custom canonical URL.
