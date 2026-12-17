# OBPC Addition Walkthrough

3D walkthrough of the Bible Presbyterian Church of Olympia sanctuary addition, built from the 3/13/2026 plan set. Dimensions are scaled from the drawings and approximate.

Live site: https://adamjhunter-tech.github.io/obpc-walkthrough/

On an iPhone, open the link in Safari, tap Share, then Add to Home Screen. It works offline after the first launch.

To add a carpet tile for everyone: put the image in `tiles/`, add a line to the `TILES` list in `index.html`, add the file to the `ASSETS` list in `sw.js`, and bump `CACHE` in `sw.js` (v1 to v2) so phones pick up the change.
