# CSA30203 Individual E-Portfolio

A responsive static portfolio website designed for GitHub Pages.

## Files
- `index.html` — all portfolio sections and content
- `style.css` — responsive dark/light theme and layout
- `script.js` — mobile navigation and reading progress bar

## Preview locally
Open `index.html` in a web browser.

## Publish with GitHub Pages
1. Create a new GitHub repository. A repository named `yourusername.github.io` publishes at `https://yourusername.github.io/`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. If using a normal repository name, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Before submission
Replace every `[placeholder]` with accurate personal information and researched content. Add real supporting evidence and references. Do not claim qualifications or experience you do not have.

## Galaxy effects
This version adds a lightweight animated starfield, twinkling stars, occasional shooting stars and a softly drifting nebula glow. It respects the visitor's reduced-motion accessibility preference.

## Cursor effects restored
A soft purple/cyan cursor halo follows the pointer with a small luminous dot. The halo expands slightly over links, buttons and interactive cards. Cursor effects are automatically disabled on touch devices and when reduced motion is preferred.

## Cursor-reactive typography
On desktop, letters in headings, navigation, buttons and selected labels gently shift away from the mouse pointer and glow briefly when approached. The effect is disabled on touch devices and for visitors who prefer reduced motion.

## Card hover interaction
Text inside cards remains stationary. On desktop, hovering over a content card makes the whole card gently rise and enlarge with a soft purple/cyan glow. The individual-letter cursor movement has been removed.

## Profile photo and LinkedIn
The profile card uses `assets/adam-profile.webp`. The contact section includes a QR code at `assets/linkedin-qr.png` that opens the supplied LinkedIn profile, plus a direct profile link. Keep the `assets` folder in the repository root when uploading.

## Career pathway section
The career exploration section now presents Software Engineering, Artificial Intelligence & Machine Learning, and UI/UX & Product Development. Each card covers responsibilities, technical skills, professional skills, qualifications, industries and career progression. All three cards use the same border treatment.

## Navigation update
The top navigation contains exactly five links: Career Exploration, Skills, Plan, Evidence and Reflection. About, My Direction and Future have been removed from the navigation bar.

## Header branding
The top-left brand now displays matric number `083038` inside the purple mark and `ADAM ADREEY` beside it.

## Simplified portfolio structure and header
The About, My Direction and Future sections have been removed from the page. The five navigation destinations are Career Exploration, Skills, Plan, Evidence and Reflection. The header now shows ADAM ADREEY followed by matric number 083038 in a teal pill.

## Final layout refinements
- Lifted the homepage hero content slightly for a tighter first-screen layout.
- Reordered the full Evidence section before Reflection to match the navigation order.
- Removed numeric prefixes from section eyebrow labels.

## Homepage profile and header color refinement
- Raised the desktop hero layout and reduced the profile card slightly so the complete card is more likely to fit in the first viewport.
- Changed the matric-number pill from turquoise to a violet/purple gradient.

## Homepage refinements
- Reduced the desktop hero heading size and tightened spacing so the introduction and Explore button are more visible.
- Vertically centred the profile card alongside the hero text rather than pinning it near the top.
- Increased shooting-star frequency and visibility in the existing animated galaxy canvas.

- Removed the homepage Explore Portfolio / Discover my career interests links, the three portfolio statistics, and any scroll prompt.

## Cosmic homepage layout repair
- Rebuilt the hero markup to remove leftover statistic fragments and the scroll prompt.
- Restored a balanced two-column hero with a centred profile card and responsive typography.
- Added decorative ringed planets and a glowing sun while retaining the animated galaxy canvas and shooting stars.
