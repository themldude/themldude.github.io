# The ML Dude

Use Node.js 24 and npm. Run `npm ci` and `npm run dev` to open the blog at
http://localhost:4001/. Run `npm run build` to generate `dist/` and
`npm run preview` to serve the production build.

Edit the homepage in `src/pages/index.astro`. Add posts in
`src/posts/YYYY-MM-DD-slug.md` with a YAML `title` field. The filename sets
the date and the original /YYYY/MM/DD/slug.html URL. The homepage, related
posts and Atom feed are generated from these files.

## GitHub Pages

Set the Pages deployment source to **GitHub Actions** and the custom domain
to **themldude.com**. Pull requests to master build the site. Pushes to
master and manual runs on master publish it. Keep the root CNAME, public/CNAME
and the site URL in astro.config.mjs in sync if the domain changes.
