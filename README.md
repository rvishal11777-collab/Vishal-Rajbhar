# Vishal — Portfolio (React + Vite)

The full source of the portfolio, ready to open in VS Code.

## Run it on your computer

You need Node.js 18 or newer (https://nodejs.org).

```bash
npm install      # once
npm run dev      # opens a local site at http://localhost:5173 that reloads as you save
```

`npm run build` makes the production files in `dist/`.

## Where everything is

| Address | File to edit |
|---|---|
| `/` | `src/pages/Home.jsx` + `Home.css` |
| `/work` | `src/pages/Work.jsx` + `Work.css` |
| `/services/editing` | `src/pages/ServiceEditing.jsx` + `ServiceEditing.css` |
| `/services/motion` | `src/pages/ServiceMotion.jsx` + `ServiceMotion.css` |
| `/services/ai` | `src/pages/ServiceAi.jsx` + `ServiceAi.css` |
| `/services/real-estate` | `src/pages/ServiceRealEstate.jsx` + `ServiceRealEstate.css` |
| `/services/events` | `src/pages/ServiceEvents.jsx` + `ServiceEvents.css` |
| `/services/social` | `src/pages/ServiceSocial.jsx` + `ServiceSocial.css` |

```
index.html            page title, fonts, meta description
src/routes.js         address -> page list (add a new page here)
src/main.jsx          starts the site
src/lib/dc.js         small helpers (css() turns a CSS string into a style object)
src/pages/*.jsx       one file per page
src/pages/*.css       that page's styles
public/media/         every video, poster and image
vercel.json           Vercel settings (page addresses + caching)
```

### How a page file is laid out

Each `src/pages/X.jsx` has two parts:

1. **`class Component`** at the top — the logic: lists of projects and videos
   (`VIDS`, `work`, services…), state, the scroll animations, the cursor, the form.
2. **`render()`** at the bottom — the markup. Anything written as `{v.something}`
   comes from `renderVals()` in the class above.

### Common edits

- **Change text**: search for it in the page's `.jsx` file (Ctrl+Shift+F in VS Code) and type over it.
- **Change a colour or spacing**: in the page's `.css` file, or the `style="…"` on the element.
- **Swap a video**: put the new file in `public/media/` and change its path,
  e.g. `'/media/colab-ai.mp4'`. Each video has 3 files: the full video (with sound),
  a short silent `-preview.mp4` that loops on the card, and a `-poster.jpg`.
- **Add a video to a service page**: in that page's `.jsx`, copy one entry in the
  list of videos and change the title, length and file paths.
- **WhatsApp number**: search for `918097963016`.
- **Contact form → Google Sheet**: in `src/pages/Home.jsx`, set `leadsUrl` in
  `static defaultProps` to your Apps Script web-app URL.

## Put it online (Vercel)

1. Push this folder to a GitHub repository (`node_modules` and `dist` are ignored).
2. In Vercel: **Add New → Project →** import the repo. Vercel detects Vite by itself → **Deploy**.

Deploy from GitHub rather than with the CLI or drag-and-drop: the media is ~440 MB,
and on the free plan the CLI only accepts 100 MB.
