Academic website for Alireza Habibi Khouzani. Upload the contents of this archive to the root of the GitHub Pages repository. Enable Pages from the main branch, root folder. The CV page contains a public academic overview only; no CV PDF is included.


## Activate the CV request form before publishing
1. Sign in at https://formspree.io/ and create a new form named CV Requests. Choose your own receiving account and complete any verification required.
2. Copy the form ID from the endpoint shown in the dashboard (the part after /f/).
3. Open assets/cv-request.js in a text editor and replace the empty string in `const CV_FORM_ID = "";` with that ID. Do not insert passwords or API secrets.
4. Upload the site and submit a test request on the published CV page. Confirm it appears in your Formspree dashboard.
Until configured, the form displays an unavailable message and cannot submit. No CV is stored or automatically sent. Review requests manually.

## Final polish
Page-specific metadata, social preview, ORCID, responsive refinements and keyboard navigation added. Local links and JavaScript syntax checked. Browser rendering and live external link checks remain incomplete; verify before publishing.

## Visual research portfolio
Eight publication detail pages and six project detail pages. Six publication methodology figures are stored locally from the supplied assets, including the original Meta-Stacking and RFE/Boruta workflows. Project 5 shares the same local RFE/Boruta methodology image. The five other project images are stored locally, including the original animated LiDAR GIF. Publication list labels and detail captions describe research methodology, not standalone results. Wildfire transfer learning and flood hazard feature selection retain their previous externally linked methodology figures and clearly labeled local conceptual fallbacks: the supplied ZIP does not contain original raster figures for those two publications. External image availability and publisher reuse rights should be checked before publication. No changes to CV privacy, award, site design or form configuration.
