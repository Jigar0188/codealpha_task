# CodeAlpha Image Gallery

A simple client-side image gallery demo built with HTML, CSS, and JavaScript.

## Overview

- Lightweight gallery to display images from the `images/` folder.
- No build tools or server required — just static files.

## Features

- Responsive grid layout
- Click to view larger image (lightbox-style)
- Easy to add or remove images by updating the `images/` folder

## Live Preview

Open [index.html](index.html) in your browser to view the gallery.

## Project Structure

- [index.html](index.html) — Main HTML file
- [style.css](style.css) — Gallery styles
- [script.js](script.js) — Gallery behavior and interactions
- images/ — Folder containing gallery images

## Usage

1. Clone or download the project files.
2. Place your images into the `images/` folder.
3. Open [index.html](index.html) in a web browser (double-click or Right-click → Open with).

Optional: serve locally with a simple static server (helps with some browser restrictions):

- Using Python 3:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Customization

- Update layout and spacing in [style.css](style.css).
- Change gallery behavior (transitions, lightbox) in [script.js](script.js).
- Add or remove images from the `images/` folder.

## Contributing

Contributions are welcome — open an issue or send a PR with improvements.

## License

This project is provided "as-is". You may reuse or modify the code for personal or commercial projects. If you want a formal license, add one (e.g., MIT) to the repository.

## Credits

Created for CodeAlpha image gallery demo.
