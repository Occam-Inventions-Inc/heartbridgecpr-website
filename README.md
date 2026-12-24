# heartbridgecpr.com

Source for the HeartBridge website, published with GitHub Pages.

## Where things live

| What | File |
|---|---|
| Home page | `index.md` |
| About page | `about.md` |
| News items | `_data/news.yml` |
| Email, LinkedIn, Mailchimp signup, disclaimer | `_config.yml` |
| Photos | `assets/images/` |
| Demo video | `assets/video/` |
| Styling | `assets/css/site.css` |
| Shared header and footer | `_layouts/default.html` |

## Editing text

1. Open the file on github.com and click the pencil icon.
2. Change the words between the tags. Leave the tags themselves (`<p>`, `<h2>` and so on) and the `---` block at the top alone.
3. Click **Commit changes**, choose **Create a new branch**, then **Propose changes**.
4. Fill in the regulatory checklist, then merge the pull request. The live site updates a minute or two later.

## Adding a news item

Open `_data/news.yml`, copy one block (from `- date:` down to its last link), paste it at the top and edit it. The page sorts items by `date` automatically.

## Adding photos

Upload with **Add file → Upload files** into `assets/images/`, using the exact file name the page expects. Until a photo is uploaded, the page shows a dashed placeholder telling you the file name.

- `assets/images/hero.jpg`: Home page background (shown in grayscale automatically). Replace it with any photo you have the rights to use.
- `assets/images/device-closeup.jpg`: Home page, next to "The HeartBridge advantage"
- `assets/images/team.jpg` and `assets/images/team-lab.jpg`: About page slideshow, with the demo video
- `assets/images/news-gallery/`: News page slideshow. The list, order and captions are in `_data/news_gallery.yml`
- `assets/images/library/`: photos kept for later, not shown on any page yet

To give a news item a preview photo, upload it to `assets/images/news/` and add a line like `image: /assets/images/news/revive-2026.jpg` to that item in `_data/news.yml`.

## Demo video

The About page slideshow plays `assets/video/heartbridge-demo.mp4` with `assets/video/demo-poster.jpg` as its still image. Keep the video under about 25 MB so it loads quickly.
