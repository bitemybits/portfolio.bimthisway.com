# Pierluigi Ciullo · BIMTHISWAY

The portfolio and printable CV are static pages. Serve the repository root directly, for example with `python3 -m http.server 8000`. No package install is required.

## Editing

- Edit the project records, experience and translations in `content.js`. Use a single string for shared text or four strings in English, French, Italian and German order.
- Keep project IDs stable for shared links such as `#project-seven`. The first image in each slide list is the cover. Only link to a specific project. The employer is recorded separately from the practice or operator publishing the reference.
- Edit templates in `localize.js`, interactions in `app.js` and styles in `style.css` and `projects.css`.
- Professional projects use the default category. Update the country mapping in `app.js` when adding one. Personal projects use `category: "personal"` and include a project type and optional software. Check the AI disclosure when adding images. The Home Lab tab renders a standalone case study from the four translations in `content.js` and the annotated illustration in `localize.js`. Keep operational inventories private.
- Set `years` to the year or range of Pierluigi’s work, for example `2014` or `2020–2022`. Use `phase` for design stages. If only employment dates are known, set `useEmployerYears: true` and link the project to its job so the dates are shown in parentheses beside the practice name.
- Direct links use `?lang=en&section=personal#work` or `?lang=en#project-cusco`. The project count and gallery navigation follow the active selection.
- Run `node generate.cjs && node check.cjs` after edits. Commit both HTML files with the source changes. The generator refreshes the English HTML fallback and content hashes used by static hosting.
- Check the photo pairings on wide screens after reordering projects. In a browser, check both view switches, each gallery, Escape and arrow keys, dark mode, the language menu, and the print preview for the CV.

## Image sources

- The Home Lab axonometric is an AI-generated conceptual illustration, independent of the actual hardware layout.

Credits appear beneath the images in the viewer. The project links are part of the catalogue.

- Pierluigi Ciullo provided the AI renders of Cusco, the Turin villa and the 2007 Lecce project, based on his original project documents.

- Marseille, Haymarket and Nanshan photography comes from Foster + Partners project pages. The Tulip visualisations were published via designboom.
- Soundport, Ferring Pharmaceuticals A/S. Dome and atrium photographs (FP822669 and FP822671) © Nigel Young / Foster + Partners, via [Mikkelsen Arkitekter](https://en.mikkelsengroup.dk/projekt/ferring-soundport-projekt-kontorer-og-laboratorier-ma). The project link goes to [Foster + Partners’ own post](https://www.linkedin.com/posts/foster-%26-partners_architecture-design-construction-activity-7235225039233507329-PN8i).
- The three views of the WHO headquarters (Building A) in Geneva are from [B+S Ingénieurs SA](https://bs-ingenieurs.ch/projets/oms-batiment-a.html). The gallery links to the image source and [Itten+Brechbühl’s renovation project](https://www.ittenbrechbuehl.ch/fr/projets/siege-organisation-internationale-geneve/). Photo dates and individual photographer credits are not listed. The dates on the project describe Pierluigi’s involvement.
- Mark Niedermann photographed Coop TH12 for Burckhardt.
- The Stücki Park campus and street views are from [Swiss Prime Site](https://sps.swiss/de/stories/story-detail/stuecki-park-ii-ein-stueck-mehr-labor).
- Frank Blümler and Beat Bühler photographed [Cantonal Hospital Aarau](https://burckhardt.swiss/en/project/cantonal-hospital-aarau-2/) for Burckhardt. The earlier façade and park views come from Kantonsspital Aarau. The Hagnau site plan comes from Burckhardt.
- The SANY images come from [SANY](https://zsy.sany.com.cn/product_wisdom/), [Guangtian](https://www.sohu.com/a/539881299_121123923) and [SANY Cloud City](https://www.sanyiyundu.cn/). The GEN02 image comes from STACK Infrastructure.
- Additional renderings, photographs and drawings are from Pierluigi Ciullo’s work samples. References to the samples identify the source document. Authorship and rights in individual images remain with their creators.

Inter is self-hosted under the SIL Open Font License. See `fonts/inter-license.txt`.
