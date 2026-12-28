# Anusha Halakeri · Developer portfolio

A static portfolio for Java full-stack and software engineering roles. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide and a locally served Manrope font. Includes responsive navigation, dark and light themes, reduced motion, keyboard-accessible project dialogs, professional links and a downloadable public résumé.

## Local development

Use Node 22.12+ and npm. From the project root in PowerShell run

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1 --port 5174 --strictPort
```

Open http://127.0.0.1:5174. A second terminal can run the browser checks against the running site. They use Playwright Core and an installed Microsoft Edge.

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

Build runs TypeScript checking and generates dist. Use the preview URL printed by Vite to review the build. No backend, authentication or API keys are required.

## Editing

- src/data/profile.json contains approved professional content. Edit skills, internship, education, certifications, contact details or projects here.
- To add a project, copy a projects entry, provide title, category, stack, summary, features, challenge and the exact public repository name. Use an empty repo value for private work. Omit demo unless verified. Update the expected number of projects in scripts/check.mjs.
- src/pages composes the page, src/components contains reusable navigation, src/hooks handles theme and navigation, src/sections renders project details, src/assets contains the decorative wave and src/styles defines theme tokens and responsive CSS.
- public contains only finished public assets. Never put a private résumé or personal files here.

## Public résumé and privacy

On Windows with Python 3 and Segoe UI installed, rebuild the PDF and preview from the approved JSON. The generator never copies the private document. Inspect the resulting page for wrapping after changing content. If a PDF would overflow the page, the generator stops.

```powershell
python -m pip install --target .local reportlab pillow pypdf
$env:PYTHONPATH='.local'
python scripts/resume.py
npm.cmd run build
python scripts/privacy.py 'C:\path\to\original-resume.pdf'
```

Keep the original outside this repository. The final check compares the private number in memory to local sources and built files and inspects the public PDF. Manually review new images, contact details and links before sharing.

## Deployment

Publish only with the owner's approval. Create a GitHub repository, push the reviewed sources and import the repository into Vercel as a Vite application. Use the project root, npm run build and dist. vercel.json includes basic headers. The build uses SITE_URL or VERCEL_PROJECT_PRODUCTION_URL for canonical, Open Graph and sitemap links. Set SITE_URL to your confirmed HTTPS origin and rebuild if using a custom domain. Without a production origin the canonical tag is omitted and the sitemap has no invented URLs. Verify /robots.txt, /sitemap.xml, /preview.png and /Anusha-Halakeri.pdf on the approved deployment. No domain or hosting account is bundled.