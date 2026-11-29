# rafay.os rebuild

Run `npm ci`, then `npm run dev` or `npm run build` (Node 22 recommended). Copy `.env.example` to `.env.local` and configure the server credentials. Google fonts are loaded through next/font at build time, so the build machine requires network access.

All original public assets and CVs are retained. The new interface lives in `src/components/os`, `src/app/globals.css`, and the updated App Router pages. Old unused components remain in the archive for reference.

## Missing content / TODO
- `public/me.webp` and `public/intro.mp4` were not in the original ZIP. Add these; About detects both. Home also detects the photo.
- Seven projects lack verified screenshots and hover videos. FatimaZ uses the supplied video and screenshot.
- Odoo case study client details, timeline, metrics, and quote are placeholders; workflow is illustrative.
- Three testimonials need approved real quotes.
- Translator description needs confirmation.
- GitHub contribution calendar needs a token; repo cards use public REST API.
- Agent and contact require credentials. Rate limits are per server instance, not distributed.

## Verification and deviations
Build was attempted after each phase, but npm dependency installation failed in this environment and Next.js was unavailable. No successful build, runtime test, or Lighthouse score is claimed. The command palette uses a native accessible dialog and search instead of cmdk (dependency could not be installed). Keyboard navigation uses native Tab and Enter. Animations include card reveals, hover video, module flow, pinned ERP stack, boot, cursor and scramble; not all requested fine-grained motion effects have been implemented or visually verified. The supplied FatimaZ walkthrough is reused as the hover video rather than a separate 10–15-second clip. Run a complete browser/mobile/accessibility pass before deployment.
