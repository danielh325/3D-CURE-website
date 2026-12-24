# 3D CURE — Website

Source for **[3d-cure.vercel.app](https://3d-cure.vercel.app)**, the site for 3D CURE. 3D CURE designs **affordable 3D-printed prosthetics and orthoses** to widen access to orthopedic care in Ethiopia.

## Highlights
- **Interactive 3D viewer:** visitors can rotate and zoom real hand-brace designs (`assets/models/*.stl`) in the browser. Built with Three.js, `STLLoader` and `OrbitControls`.
- **Portfolio and process pages** show how a device goes from scan to print to fitting.
- **SEO:** JSON-LD structured data for the Organization, WebSite and FAQPage schemas, plus `sitemap.xml` and `robots.txt`.
- Responsive and built without a framework: plain HTML, CSS and JS with no build step.

## Tech stack
HTML5 · CSS3 · JavaScript · Three.js · `<model-viewer>`

## Run locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
