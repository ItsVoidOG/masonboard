# Mason Board | Web & Digital Design

A static portfolio for Mason Board, a Web & Digital Designer in Oklahoma City. It includes seven standalone case studies, desktop and mobile website captures, and an about and contact section. All pages run with HTML, CSS and a small JavaScript file for screenshot enlargement. Case studies and screenshot links also work with JavaScript disabled.

[View the portfolio](https://portfolio.masonboard.com/)

## Preview locally

Clone or download this repository. From its root, run the command below and open [localhost:8000](http://localhost:8000/).

```sh
python -m http.server 8000
```

## GitHub Pages

The site is configured to deploy from the root of `main` through GitHub Pages. The root `CNAME` file defines `portfolio.masonboard.com` as the custom domain. The `.nojekyll` file lets GitHub Pages serve the static files directly.

## Edit the portfolio

| To edit | Open |
| --- | --- |
| Hero, work listings, about or contact details | `index.html` |
| A case study, its visit links or its page metadata | The corresponding HTML page in `work/` |
| Colors, typography, spacing or responsive styles | `assets/site.css` |
| Screenshot viewer behavior | `assets/site.js` |
| Screenshots | `assets/captures/` |

The contact section links to LinkedIn and GitHub. To add an email address, add a link to the contact section with `href="mailto:your-address@your-domain.com"` and visible link text. Use an address you want visitors to see. To add canonical URLs or Open Graph images, use absolute URLs under `https://portfolio.masonboard.com/` in the relevant page’s `<head>`.

## Add a project

1. Duplicate a case study in `work/` and give it a short, lowercase filename with hyphens. Update its title, meta description, role, contribution copy and links.
2. Put project images in `assets/captures/` or add a separate folder under `assets/` for graphic design. Update the image paths, `width`, `height` and alt text. For graphic design work, use the `detail-figure` layout with a single artwork image instead of the desktop and phone composition.
3. Add the new project to the homepage by copying a `project` article. Change the card name, description and link. A second section can reuse the `work` and `projects` classes when there are enough graphic design projects to give them their own section.
4. Update the previous and next links on the adjacent case studies and in the new case study.

## Screenshot notes

The sixteen primary images are genuine Cloud Browser captures at 1440 × 900 and 390 × 844. They show the seven project homepages and the public Traveler’s Harbor guest handbook. Four additional examples show the orchestra’s concert landing page, Elite Taxes in Arabic, Atlas Tax Services in Spanish and Cobra Haul’s pricing. The supplementary concert and pricing images were sized to 1440 × 900 from smaller desktop captures with the relevant section visible. All images are served locally as optimized WebP files.

The Traveler’s Harbor case study links to the public homepage and public guest handbook. The staff contribution is described in the case study copy.

Bricolage Grotesque and Geist are self-hosted. Their license files are in `assets/fonts/`.
