# Engineering Explorer

Open **index.html** in a browser. Keep **app.js**, **profiles.js** and **styles.css** in the same folder.

## Publish to GitHub Pages

1. Create a repository called **engineering-explorer**. GitHub Free supports Pages on public repositories.
2. Upload these files to the root of **main**.
3. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/(root)**, and save.
4. Copy the URL shown in Pages settings. The usual address is **https://YOUR-GITHUB-OWNER.github.io/engineering-explorer/**.
5. Substitute the live address in both places in **canvas-embed.html**, then paste the snippet into the Canvas HTML editor. Check the embed and direct link in Student View.

[GitHub publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)  
[Canvas HTML Editor Allowlist](https://community.instructure.com/en/instructure/kb/articles/387066-canvas-html-editor-allowlist)

## Edit the directory

Edit **profiles.js**. The **people** array holds individual profiles, and **cases** holds community case studies. Each **year** is the date of the featured contribution and **fields** can contain several disciplines. The app generates filter options from the catalogue. Each **bio** item is a paragraph, and **sources** holds the labelled research links.

The original project illustrations are offered under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with credit to Engineering Explorer. The case study illustrations show general water-flow concepts.

To add a properly licensed photograph, add an **image** object with **src**, **alt**, **credit** (creator and licence) and **source** (rights or source page). Use a local relative path for a bundled image.

Engineering fields were informed by [The 15 Different Types of Engineers You Should Know About](https://artofsmart.com.au/engineering/types-of-engineers/).