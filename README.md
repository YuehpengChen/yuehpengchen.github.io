# Yueh-Peng Chen · Academic homepage

Static site served by GitHub Pages from the root of `main`. The English pages are
at the root and the Traditional Chinese pages are in `zh/`. Update corresponding
pages together. The language links keep visitors on the same topic.

- `index.html` — biography, profile links and selected publications
- `projects.html` — illustrated research narrative with links to the papers
- `publications.html` — accepted articles, journal articles and conference work
- `teaching.html` — five courses with Traditional Chinese and English titles
- `lab.html` — graduate researchers, alumni, undergraduate research and capstone teams
- `patents.html` — patent grants grouped by invention
- `awards.html` — academic honors, supervised students’ awards and research team awards
- `contact.html` — university affiliation, email and public profiles

Keep section and article IDs identical in both languages. `language.js` preserves
section links when switching languages. Legacy home page bookmarks such as
`#teaching` open the corresponding page. `publications.js` filters the HTML list
in the browser. Move accepted work into the journal list when it is published,
retaining the original ID and adding the DOI. Attach corrections to the article.

Use only published figures. Preserve the attribution and license on both pages.

- `figures/touch.jpg` — [Chen et al., Scientific Reports, Fig. 1](https://doi.org/10.1038/s41598-020-62327-x) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- `figures/hip-ultrasound.jpg` — [Chen et al., Biomedical Journal, Fig. 1](https://doi.org/10.1016/j.bj.2023.100614) · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

Check advising credits before adding student work or awards. Keep the course
list as confirmed by the instructor. Keep private correspondence, student
identifiers, patient data, credentials and unpublished files out of the repository.

No build step, external fonts or analytics. Preview with
`python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/.
