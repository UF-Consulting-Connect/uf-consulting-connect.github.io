# UF Consulting Connect

A central hub for University of Florida students exploring, preparing for, and
pursuing a career in consulting. It is a student-led initiative and not an
official University of Florida website.

**Most updates only need the files in [`content/`](content/).** You can edit
them on GitHub in your browser, with nothing to install.

- [Before launch](#before-launch)
- [Update content](#update-content)
- [Publish the site for the first time](#publish-the-site-for-the-first-time)
- [Use a custom domain](#use-a-custom-domain)
- [Run it on your computer](#run-it-on-your-computer)
- [How the project is organized](#how-the-project-is-organized)
- [Maintenance](#maintenance)
- [Moving to UF hosting](#moving-to-uf-hosting)

## Before launch

Missing items show as "To be updated" or "Link coming soon", so the site can be
published before this list is finished.

| Needed | Where it goes |
| --- | --- |
| Casebook link or PDF | `content/site.yaml` |
| HIREWarrington link | `content/site.yaml` |
| Official UF or Warrington logo file, with written approval | `content/images/`, then `headerLogo` in `content/site.yaml` |
| Descriptions, applications, and contacts for GSCO, Rem on Campus, and 180 Degrees | `content/organizations.yaml` |
| Descriptions and applications for both competition teams; website and contact for Business Ethics | `content/opportunities.yaml` |
| Darden, Wharton, and Ross casebook links | `content/prepare.yaml` |
| Events | `content/events.yaml` |

Also confirm:

- Everyone in the homepage photo, and the photographer, agrees to its public use.
- Each organization agrees to its logo being shown.
- Each named contact agrees to their name and email being public.
- If a UF logo is used, that UF accepts it alongside the footer's "not an
  official University of Florida website" notice, and that the welcome text
  naming Warrington is acceptable.

## Update content

1. On GitHub, open the file from the table below.
2. Click the pencil icon and make the change.
3. Click **Commit changes**. The site updates in a few minutes.

| To change | Edit |
| --- | --- |
| Student organizations | `content/organizations.yaml` |
| Case competition teams | `content/opportunities.yaml` |
| Events and deadlines | `content/events.yaml` |
| Questions and answers, including recruiting timelines | `content/faqs.yaml` |
| External resources and public casebooks | `content/prepare.yaml` |
| Casebook, HIREWarrington link, logo, menu, footer notice | `content/site.yaml` |
| Homepage text and photo | `content/home.yaml` |
| Consulting 101 text and firm types | `content/consulting-101.yaml` |
| Portal notice and sample profiles | `content/portal.yaml` |

Each file starts with instructions.

**Rules for these files (YAML format)**

- Keep the spaces at the start of each line exactly as they are. Never use tabs.
- `""` means "not known yet".
- Put text in "double quotes" if it contains a colon followed by a space, or a `#`.
- After `>-`, text can run over several lines with the same indentation.
- Lines starting with `#` are notes and never appear on the site.

**If you make a mistake**, the live site stays as it was. Open the **Actions**
tab, click the run with the red X, and look for "Content problem". The message
names the file and what to fix, for example:

```
Content problem in content/events.yaml
  - items > entry 1 > date: must be a real date written as YEAR-MONTH-DAY, like 2027-01-31
```

To undo a change, open the file, click **History**, and copy back the earlier text.

### Common tasks

**Add or remove a student organization.** In `organizations.yaml`, copy or delete
a whole block, starting at `- name`. Upload its logo to `content/images/` and
type the file name after `logo:`.

**Add an event.** Follow the pattern at the top of `events.yaml`. Past events
disappear on their own; delete old entries occasionally.

**Replace the casebook each year**

1. Upload the PDF to `public/casebooks/` with the year in its name, such as
   `uf-casebook-2027.pdf`. GitHub's website accepts files up to 25 MB.
   Alternatively, use a link to wherever it is hosted.
2. In `site.yaml`, under `casebook`, update `title` and set `link` to
   `"/casebooks/uf-casebook-2027.pdf"` or the full web address.

Every casebook button updates at once. PDFs in that folder are public, and old
versions stay in the project's history even after deletion.

**Add a question.** In `faqs.yaml`, copy a block starting at `- question`.

**Add resources or a new resource section.** In `prepare.yaml`, copy an item, or
a whole section starting at `- heading`. The page menu updates itself.

**Change the homepage photo.** Upload a landscape photo at least 1600 pixels wide
to `content/images/`, then update `heroImage` and `heroImageAlt` in `home.yaml`.
Smaller versions are created automatically.

## Publish the site for the first time

The site uses **GitHub Pages**. It is free for public repositories, connects
directly to the code, and supports custom domains. (Private repositories need a
paid GitHub plan.)

1. Create an empty **public** repository on GitHub named `uf-consulting-connect`.
   Do not add a README or license. An organization account makes later handover
   easier than a personal one.
2. In the new repository, open **Settings > Pages** and set **Source** to
   **GitHub Actions**.
3. Upload this project. The easiest way is [GitHub Desktop](https://desktop.github.com/):
   **File > Add Local Repository**, choose this folder, then **Publish repository**
   or push. From a terminal instead (replace `YOUR-ACCOUNT`):

   ```bash
   git remote add origin https://github.com/YOUR-ACCOUNT/uf-consulting-connect.git
   git push -u origin main
   ```

4. Watch the **Actions** tab. When the run turns green, the site is at
   `https://YOUR-ACCOUNT.github.io/uf-consulting-connect/`.

If GitHub Desktop creates the repository for you, untick "Keep this code
private", do step 2 afterward, and re-run the failed job from **Actions**.

After this, every change saved to `main` is checked and published automatically
by `.github/workflows/deploy.yml`.

## Use a custom domain

1. Get the domain. A `ufl.edu` address must be approved and set up by UF.
2. In **Settings > Pages > Custom domain**, enter it and save.
3. At the domain's DNS provider, add a `CNAME` record pointing to
   `YOUR-ACCOUNT.github.io`. (For a domain without a prefix like `www`, follow
   [GitHub's instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).)
4. When the check passes, tick **Enforce HTTPS**.
5. In **Actions > Publish website**, click **Run workflow** so page addresses
   are rebuilt for the new domain.

## Run it on your computer

Only needed for design or code changes. Install [Node.js](https://nodejs.org/)
(LTS version), then run these in the project folder:

| Command | What it does |
| --- | --- |
| `npm install` | Downloads the tools (first time only) |
| `npm run dev` | Live preview at http://localhost:4321 |
| `npm run build` | Creates the finished site in `dist/` |
| `npm run preview` | Shows the finished site |
| `npm test` | Tests the portal's search and filters |
| `npm run check:links` | Finds broken internal links (after a build) |

## How the project is organized

```
content/            Words, links, and images: edit these
public/             Files published as they are (casebook PDFs, icon)
src/
  styles/tokens.css   Colors, fonts, spacing
  styles/global.css   Base styles and buttons
  components/         Reusable parts: header, footer, cards, FAQ, buttons
  layouts/Base.astro  The frame around every page, including search metadata
  pages/              One file per page
  lib/content.ts      Loads the content files and checks them for mistakes
  portal/             Peer Casing Portal (see its own README)
scripts/, tests/    Automatic checks
.github/workflows/  Automatic publishing
```

**Technology.** [Astro](https://astro.build/), an open-source tool that produces
plain HTML and CSS. JavaScript is used only for the phone menu, hiding past
events, and the portal. Other dependencies: `yaml` (reads the content files),
IBM Plex Sans (the font, served from this site), and Astro's sitemap add-on.
There is no database, tracking, or cookies.

**Add a page.** Copy a file in `src/pages/`, create its content file and a
matching entry in `src/lib/content.ts`, then add it to `navigation` in `site.yaml`.

**Design rules.** Change colors only in `tokens.css`. Do not use UF orange for
small text on white, or white text on orange: both fail contrast requirements.

**Accessibility.** The target is WCAG 2.2 AA. When editing, describe every photo,
keep headings in order, and write link text that makes sense on its own. PDFs
need to be accessible too, including the casebook.

## Maintenance

| When | What |
| --- | --- |
| Each semester | Update organizations, contacts, deadlines, and events. Click every external link. |
| Each year | Replace the casebook. Review the FAQ timelines. Update the portal's sample dates. |
| Twice a year | Run `npm outdated` and `npm audit`, update packages, and check the site before publishing. |
| At handover | Give the new team admin access to the repository and domain before anyone leaves. |

`npm audit` reported issues in Astro's SVG optimizer at first release (December
2026). That code runs only while building, on this project's own files, and is
not sent to visitors. Update Astro when a fix is available. Do not run
`npm audit fix --force`, which would install a much older version.

## Moving to UF hosting

- **Any web server:** run
  `npx astro build --site https://ADDRESS --base /FOLDER` (omit `--base` when not
  in a subfolder) and copy `dist/` to the server. No server software is needed.
- **A UF content management system:** the text is in `content/`, separate from
  the design, and `src/styles/tokens.css` lists the design values.
- **Ownership:** transfer the repository under **Settings > Transfer ownership**.
- **The portal** must not hold real student data until UF approves its sign-in,
  storage, and privacy arrangements. See [`src/portal/README.md`](src/portal/README.md).
