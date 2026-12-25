<div align="center">

# 3D CURE

**Affordable 3D-printed prosthetics and orthoses, designed in Ethiopia**

<img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
<img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white">
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
<img alt="Three.js" src="https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white">

[Live site](https://3d-cure.vercel.app) · [Instagram](https://www.instagram.com/3d_cure25/) · [Portfolio](https://danielh325.github.io/eunchan/)

<img src="docs/preview.png" alt="3D CURE home page with a 3D-printed hand brace" width="100%">

</div>

## Overview

3D CURE designs custom prosthetics, orthoses and braces that cost less than conventional devices, to widen access to orthopedic care in Ethiopia. This repo is its website.

## Highlights

- **Real 3D model:** the home page shows an actual hand-brace design, live in the browser. Drag it to turn it.
- **From scan to fitting:** the process section explains how a device is made.
- **Search-ready:** structured data for the organization, website and FAQ, plus a sitemap.
- **Glass controls** over the content, with solid versions for people who turn transparency off.
- **Dark mode** and layouts for phone, tablet and desktop.

## How it works

Plain HTML, CSS and JavaScript with no build step. Three.js renders the brace from `hand-brace.bin`, a 0.7 MB copy of the 16.6 MB original print file. A still image shows until it loads, and stays if the browser cannot draw 3D. The contact form posts to Formspree.

## Tech stack

HTML5 · CSS3 · JavaScript · Three.js · Vercel

## Getting started

```bash
git clone https://github.com/danielh325/3D-CURE-website.git
cd 3D-CURE-website
python3 -m http.server 8000   # open http://localhost:8000
```

Every push to `main` deploys the site.

## Project structure

```
index.html        the site
pages/            standalone portfolio section and earlier versions
assets/css, js/   styles and scripts
assets/models/    original print files (.stl) and the web copy (.bin)
assets/images/web/ compressed images the site uses
```

## Limitations

The 3D view turns left and right only, and cannot be zoomed.

---

<div align="center">

**Eunchan (Daniel) Hwang** · BME + CS at Duke

[Portfolio](https://danielh325.github.io/eunchan/) · [GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
