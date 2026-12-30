# Portfolio

Jason Inosante's portfolio. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Open it in VS Code

1. Install [Git](https://git-scm.com/downloads) and [VS Code](https://code.visualstudio.com/).
2. In VS Code, press `Ctrl+Shift+P`, run **Git: Clone**, and paste `https://github.com/Lazyier26/My-Portfolio.git`.
3. Sign in to GitHub when asked, choose a folder, then select **Open**.
4. Install the recommended **Live Server** extension when VS Code offers it.
5. Right-click `index.html` and choose **Open with Live Server**. The page reloads when you save.

## Save your changes to GitHub

Open **Source Control** (`Ctrl+Shift+G`), write a short message, select **Commit**, then **Sync Changes**.

## What to edit

| To change | Edit |
| --- | --- |
| Projects, skills, email, social links | `js/data.js` |
| Certificates and badges page | `js/certificates.js`, with pictures in `assets/certificates/` |
| Intro, About and Contact text | `index.html` |
| Scroll and entrance effects | `js/motion.js`, and the Motion block at the end of `css/style.css` |
| Colors | the `:root` block at the top of `css/style.css` |
| Your photo | `assets/jason-hero.webp` (opening screen) and `assets/jason.webp` (ID badge), both with a transparent background |
| Project screenshots | `assets/projects/` (16:10, about 1400 px wide) |

To add a project, copy one block in `js/data.js` and change its values. Set `show: false` to hide one.

## Put it online with GitHub Pages

The repository must be public on a free GitHub plan. Go to **Settings > Pages**, set the source to
**Deploy from a branch**, choose `main` and `/ (root)`, then save.

## Credits

Typeface: Archivo, SIL Open Font License (`assets/fonts/OFL.txt`).
