# Laia Coronas Sala — Portfolio

Plain HTML, CSS and JavaScript for GitHub Pages. No dependencies or build step.

## Local development

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory.
Open the root path on port 8000. Root-relative links require HTTP.

## Editing

* The page content, navigation and footer are static HTML. Keep shared text consistent across pages. Each directory contains its own index.html.
* Edit visual styles in assets/css/style.css. The mobile menu and category filters use assets/js/site.js. Match filter labels to the pipe-separated data-categories values on each card.
* Keep original research documents in assets/docs and web graphics in assets/img. Do not commit private designs or clinical data.
* Replace assets/cv/Laia_Coronas_Sala_CV.pdf with the original PDF when updating the CV. Check downloads from Home and CV.
* The four retired project paths redirect to their related sections. Keep redirects out of sitemap.xml.
* For new public pages update the canonical URL, title, description, sharing metadata and sitemap.xml.

## Checks

Run `node --check assets/js/site.js`. Check the portfolio in a browser at narrow and wide widths, including menu dismissal with Escape, filter selection, figure enlargement, legacy redirects and downloads from Home, CV, Research and Publications.
