# Matilde Tristany Farinha · Portfolio

My personal site brings together my work in ML research and applied AI, selected publications and projects, and my CV. [Visit the live portfolio](https://matildetristany.github.io/).

The site uses HTML, CSS, and a small JavaScript file. You can edit it in a text editor and preview it without installing packages or running a build.

## Preview locally

With Python 3, run this from the folder containing `index.html`:

```sh
python3 -m http.server 8080
```

Open [localhost:8080](http://localhost:8080/). In the local source checkout, the site files are inside `dist/`. In the GitHub Pages repository, they are at the root.

## Where to make changes

| To update | Edit |
| --- | --- |
| Bio, contact details, and social links | `index.html` |
| Experience, publications, education, and community work | `index.html`, in the relevant section |
| Project descriptions and links | The `projects` section of `index.html` |
| Project figures | `assets/projects/`. Update the matching image path and alt text in `index.html` if the figure changes. |
| Portrait, banner, and closing illustration | `assets/profile.jpg`, `assets/network-art.jpg`, and `assets/brain-art.jpg` |
| Downloadable CV | Replace `assets/Matilde-Tristany-Farinha-CV.pdf` using the same filename. Both CV links point to it. |
| Browser tab and shared-link title | The `<title>` and `og:title` tags in `index.html` |
| Colors, layout, and mobile styles | `styles.css` |
| Active navigation links and timeline scrolling | `script.js` |

## Update the live site

1. Preview your edits locally.
2. Commit the changed site files to `main` at their matching paths in the GitHub Pages repository. For example, local `dist/styles.css` goes to `styles.css` at the repository root.
3. Check the Pages deployment in the repository’s **Actions** tab, then open the live site to verify the update.

If you replace the public `index.html` with a copy from the private preview, remove the `robots` meta tag with `noindex,nofollow` from the public copy so search engines can index it.

## Set up GitHub Pages

For a new personal site at `https://YOUR-USERNAME.github.io/`, create a repository named `YOUR-USERNAME.github.io`. Put `index.html`, `styles.css`, `script.js`, `assets/`, and `.nojekyll` at its root. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
