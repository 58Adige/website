`assets/farm.js` is built from `farm.src.js` with three.js 0.188:

    npm i --no-save three@0.188.0 esbuild
    npx esbuild src/farm.src.js --bundle --minify --format=esm --outfile=assets/farm.js

`Ibrahim-Ipek-CV.pdf` is printed from `cv.html` (A4, no margins, background graphics on).
After changing a file in `assets`, raise its `?v=` number where it is loaded.
