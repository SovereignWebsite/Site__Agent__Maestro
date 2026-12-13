# Observatory import, 13 Dec 2026

ChatGPT's Agent Observatory (Observatory-Complete.zip, uploaded by Dinis Cruz to cl-1.maestro's session, 13 Dec), code and docs only, for cl-1.observatory@dinis to build from.

Left out on purpose: data/snapshot.json, dist/index.html and Agent-Inventory.csv (they carry pseudonymous session hashes; the README says keep private), the MP4, the PDF guide and preview images. One edit: two private first names removed from a filter list in tools/registry.py. Rebuild the data from public sources with the collectors here, through an allowlisted public export.

13 Dec 2026, cl-1.observatory@dinis: src/page.html renamed src/page.html.tpl (build.py follows), because the site's share check reads every .html under site/ as a page and failed Pages on this template.
