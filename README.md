# Weiwei Xie — personal academic website

A responsive, static website for GitHub Pages. Open `index.html` to preview it locally. No installation, build step, framework, or API key is required. Fonts, portrait, illustration, styling, and scripts work without external services. External publication links require an internet connection.

## Publish on GitHub Pages

1. Create a GitHub repository. For a personal homepage, name it **YOUR-USERNAME.github.io**, replacing YOUR-USERNAME with your actual GitHub username. An ordinary repository name also works for a project website.
2. Upload `index.html`, `styles.css`, `script.js`, the entire `assets` folder, `.nojekyll`, `.gitignore`, and this README to the repository's root on the `main` branch. **Do not upload the original `CV_Xie.pdf`.** The website links to the public copy, `assets/Weiwei_Xie_CV.pdf`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select **main** and **/ (root)**. Save.
4. GitHub will display the published URL after deployment. A personal repository uses `https://YOUR-USERNAME.github.io/`; a project repository uses `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. See the [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) for the current settings.

All local asset links are relative, so the site supports both forms of GitHub Pages hosting. No GitHub username or repository URL has been assumed. The website has not been published automatically.

## Files and updates

- `index.html`: biography, research, publication records, appointments, education, teaching, and contact information. All content is readable without JavaScript.
- `styles.css`: visual design, responsive layouts, reduced-motion support, and print styles.
- `script.js`: publication filters/search, mobile navigation, active section links, and the copyright year.
- `assets/weiwei-xie.jpg`: your public Google Scholar portrait. Replace this file with a larger portrait to improve sharpness; also update the image width/height in the HTML if needed.
- `assets/landscape.svg`: original decorative geospatial artwork; it is not research data or a map of a real location.
- `assets/favicon.svg`: site icon.
- `assets/Weiwei_Xie_CV.pdf`: a public copy of the supplied CV with the street address, locality/ZIP, and telephone text removed. The supplied `CV_Xie.pdf` remains unchanged and is excluded by `.gitignore`.

To add a publication, copy an existing `<article class="publication">` in `index.html`. Set `data-category` to `agriculture`, `climate`, or `methods`, and `data-selected` to `true` or `false`. The filters, search index, and result count update automatically. Selected work initially shows six records; “All work” shows thirteen. The dissertation is described in Education rather than duplicated in the publication list. Two unpublished manuscripts appear separately under “Work in progress.”

Update the visible “Updated” date in the footer when making content changes. The current professional email is used in the hero, Contact section, and structured metadata in the document head.

## Sources and editorial choices

Content was prepared on December 16, 2026 from the supplied CV and [Weiwei Xie's Google Scholar profile](https://scholar.google.com/citations?user=ZWT7PDkAAAAJ&hl=en). The visual direction takes inspiration from the clear academic structure of [Kaichen Zhou's website](https://kaichen-z.github.io/), with an original layout and artwork.

- **Current position:** the CV lists South Dakota State University, jointly appointed at USDA-NASS, beginning October 2026. This is used in preference to the older University of Wisconsin–Madison affiliation on Scholar.
- **Corn yield paper:** the CV says 2025; Scholar and the [USDA publication record](https://research.fs.usda.gov/treesearch/80460) list 2026. The website uses 2026 and the publisher's DOI, `10.1117/1.JRS.20.024501`.
- **Soybean yield paper:** the website uses the published title and authors shown on [the journal page](https://www.mdpi.com/2225-1154/13/2/33) and Scholar rather than the variant title/initials in the CV.
- **Planned power outages:** the CV says 2024; Scholar and [the publisher](https://doi.org/10.1016/j.scs.2025.106163) list 2025. The website uses 2025 and the published title.
- **UAV soybean article:** title, author list, and pages follow [the publisher's record](https://www.techscience.com/phyton/v94n9/63929).
- **Learning methods:** the 2026 [transformer preprint](https://arxiv.org/abs/2603.19272) and [spiking neural network preprint](https://arxiv.org/abs/2605.00402) are clearly labeled as preprints.
- **Other records:** Scholar records supply titles, dates, and author lists where they differ from the CV, including the book chapter and the 2022 Applied Geography entry. Links to the corresponding Scholar detail record are used where a publisher link has not been verified. The Water article retains the 2021 publication year listed by Scholar and the CV despite its volume being 14(1).
- **Unpublished manuscripts:** the two in-preparation manuscripts are labeled explicitly. Intended journals listed in the CV are omitted so they are not mistaken for accepted publications.
- **Citations:** changing citation counts and indices are not hardcoded. The site directs readers to Scholar for the current record.
- **Public CV:** only the three personal-contact text lines were removed. Academic content, including the source CV's original publication wording, is preserved. The website itself uses the verified details above.

## Preview

Double-click `index.html`, or serve the folder with any static server. For example, if Python is installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. Search, topic filters, navigation, and the CV download also work when opening the HTML file directly.
