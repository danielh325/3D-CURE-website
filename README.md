<div align="center">

# 3D CURE

**Affordable 3D-printed prosthetics and orthoses, designed in Ethiopia**

Founded by [Eunchan Hwang](https://eunchan.dev)

<a href="https://3d-cure.us/"><img alt="Live site: 3d-cure.us" src="https://img.shields.io/badge/Live%20site-3d--cure.us-0B4F8A?style=flat-square"></a>
<a href="https://www.instagram.com/3d_cure25/"><img alt="Instagram: @3d_cure25" src="https://img.shields.io/badge/Instagram-%403d__cure25-C13584?style=flat-square"></a>

<img src="docs/preview.png" alt="3D CURE home page with a 3D-printed hand brace" width="100%">

</div>

**In short:** 3D CURE designs custom prosthetics, orthoses and braces that cost less than conventional devices, to widen access to orthopedic care in Ethiopia. This repo is its website.

**Built with** HTML · CSS · JavaScript · Three.js · Vercel

## Highlights

- **Real 3D model:** the home page shows an actual hand-brace design, live in the browser. Drag it to turn it.
- **From scan to fitting:** the process section explains how a device is made.
- **Glass controls** over the content, with solid versions for people who turn transparency off.
- **Dark mode** and layouts for phone, tablet and desktop.
- **Search-ready:** structured data for the organization, website and FAQ, plus a sitemap.

## How it works

There is no build step. Three.js draws the brace from `hand-brace.bin`, a 0.7 MB copy of the 16.6 MB original print file. A still image shows until it loads, and stays if the browser cannot draw 3D. The contact form posts to Formspree.

## Getting started

```bash
git clone https://github.com/danielh325/3D-CURE-website.git
cd 3D-CURE-website
python3 -m http.server 8000   # open http://localhost:8000
```

Every push to `main` deploys the site.

## Project structure

```
index.html          the site
pages/              standalone portfolio section and earlier versions
assets/css, js/     styles and scripts
assets/models/      original print files (.stl) and the web copy (.bin)
assets/images/web/  compressed images the site uses
```

## Limitations

The 3D view turns left and right only, and cannot be zoomed.

---

<div align="center">

Questions or bugs? [Open an issue](https://github.com/danielh325/3D-CURE-website/issues). If this helped you, a star helps others find it.

**[Eunchan Hwang](https://eunchan.dev)** · BME + CS at Duke<br>
[GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
