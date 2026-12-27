# Jonlill Dalawampo | Multimedia portfolio

A static portfolio with a cursor-responsive pixel portrait, a 20-second showreel, a featured first-place PNR Railway Safety Ambassador explainer, a filterable gallery, an interactive desk and service illustrations.

## Run locally

Open `index.html` in a current browser. To test with a local web server on Windows, open a terminal in this folder and run `py -m http.server 8000` if Python is installed. Visit [the local preview](http://localhost:8000). No package installation or build step is required.

## Publish on GitHub Pages

1. Create a new repository on GitHub. On GitHub Free, use a public repository. Review the work and contact details before publishing.
2. Upload the extracted contents of this folder to the repository’s main branch. Keep `index.html`, `main.css`, `portfolio.js`, `motion.js`, and `assets/` at the repository root. Keep the SVG files and the empty `.nojekyll` file there too.
3. Open Settings → Pages. Under Build and deployment, select Deploy from a branch, then choose `main` and `/ (root)`. Save and wait for GitHub to display the live link.
4. Open the published page on a phone and a desktop. Test the explainer in a signed-out browser to confirm visitors can still play the video.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Update the portfolio

- `index.html` contains the home page, about text and contact links. The Facebook link searches for Jonlill Dalawampo. Replace it with the direct profile URL when available.
- `main.css` controls the responsive layout, palette, typography, and animations.
- `portfolio.js` contains the project list, Google Drive IDs, gallery viewer, and services. The file list is curated manually. Adding a file in Drive alone will not add it here. Keep the PNR explainer first. If you reorder projects, check the shortcuts in the hero and interactive desk.
- `motion.js` animates the portrait and section transitions.
- `assets/` includes the original showreel, five muted hover clips, cover artwork, design files, illustrations, and local fonts with their licenses. The ten full videos stream from Google Drive. They require an internet connection and visitor access to the original Drive files. Five larger videos use illustrated covers.

Keep credentials, account tokens and private project files out of this repository. The site needs no API keys.
