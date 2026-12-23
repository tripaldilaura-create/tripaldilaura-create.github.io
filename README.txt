Laura Tripaldi • Personal website • v49

Preview
Extract the whole ZIP and open index.html in a browser. Keep all files together.
There is no build step, analytics, remote font request or package installation.

Editing
All sections share one header in index.html. The other HTML files redirect older links.
• index.html contains the biography, teaching list, syllabus and CV links.
• research-text.js holds three arrays of paragraphs in sigil order.
• archive-data.js is the archive source. Preserve existing IDs. For new
  entries, use a unique ID, a four-digit year, and a date in YYYY-MM-DD
  format when known. Leave unknown dates and URLs as empty strings.
  The year and type selectors are built from the records automatically.
• matter.js controls the material list, shuffle speed and pauses.
• site.css contains layout, type, colors and responsive styles.
• site.js handles the emblem, mobile navigation and legacy bookmarks.
• research.js draws and animates the sigils. archive.js renders and filters entries.
• Fonts are local IBM Plex Sans. See font-license.txt.

Sharing
The canonical URLs and preview tags in all five pages use https://lauratripaldi.net/.
When changing domains, replace that address in every HTML file. The preview
image is share.png (1200 × 630). Social platforms need the public files to
fetch the preview. The tab icon is mercury.svg.

In flux
Click the triangle of three dots on the homepage to reveal or hide the notes.
Open status.js in a plain text editor. Edit the words inside the double quotes
in the three status rows, save, then refresh index.html. Empty rows disappear.
The box stays hidden until at least one note is filled in.

Open 404.html directly to preview the missing-page animation. Keep this file
at the top level beside index.html when uploading the site.
