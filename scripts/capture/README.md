# Regenerating the app media

The screenshots and the demo video on the page are recorded from the real
apps: the [BratzCORE](https://github.com/4Before-ifc/BratzCORE) API in Docker
and the [BratzCAIXA](https://github.com/4Before-ifc/BratzCAIXA) cashier app
built for the web. Nothing in those repositories is changed.

Requirements: Docker with compose, Flutter, Node 22+, ffmpeg and the
Playwright Chromium (`npx playwright install chromium`). The commands below
expect the two repositories cloned next to this one (`../BratzCORE`,
`../BratzCAIXA`).

## 1. Start the API with a throwaway database

Use a separate compose project (`-p bratz-demo`) so the demo data never touches
your development database. `seed.mjs` deletes the seeder's sample customers and
a few of its products.

```bash
cd ../BratzCORE
cp -n .env.example .env   # fill SECRET_KEY and JWT_SECRET_KEY (python -c "import secrets; print(secrets.token_hex(32))")
docker compose -p bratz-demo down -v   # start from an empty database
docker compose -p bratz-demo up -d --build
docker compose -p bratz-demo run --rm api python seeder.py
```

If port 5432 is taken on your machine, prefix the `up` command with
`POSTGRES_PORT=55432`.

## 2. Add the demo data

```bash
# from the root of this repository
node scripts/capture/seed.mjs
```

It creates market products with made-up brands, three fictional customers
(two with discounts) and four example sales, all through the API. Running it
again changes nothing.

## 3. Build and serve the app

```bash
cd ../BratzCAIXA
flutter build web --dart-define=API_BASE_URL=http://localhost:5000/bratz
python3 -m http.server 8765 --bind 127.0.0.1 --directory build/web
```

## 4. Record

In another terminal, from the root of this repository:

```bash
node scripts/capture/capture.mjs
```

The script logs in as `caixa01@market.com`, searches products by name, fills
the cart, picks the customer with a discount, pays in cash with change and opens
the sales list, while Playwright records the window (1280×800). It also saves
the five screenshots. Output goes to `scripts/capture/.out/` (git-ignored):
`raw.webm`, `marks.json` (start and end of the useful part, in seconds) and
`screens/*.png`.

Each run records one sale, so start from step 1 for a clean sales list.

## 5. Convert

```bash
O=scripts/capture/.out
S=$(node -p "Math.max(0, require('./$O/marks.json').start - 0.2).toFixed(2)")
E=$(node -p "require('./$O/marks.json').end.toFixed(2)")

ffmpeg -y -ss $S -to $E -i $O/raw.webm -an -vf "scale=1280:-2,fps=24" \
  -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -deadline good -cpu-used 2 static/media/bratz-demo.webm
ffmpeg -y -ss $S -to $E -i $O/raw.webm -an -vf "scale=1280:-2,fps=24,format=yuv420p" \
  -c:v libx264 -preset slow -crf 26 -movflags +faststart static/media/bratz-demo.mp4
ffmpeg -y -i $O/screens/caixa.png -c:v libwebp -quality 82 static/media/bratz-demo-poster.webp
# link preview (og:image): 1200×630 JPEG, which every social network accepts
ffmpeg -y -i $O/screens/caixa.png -vf "scale=1200:-1,crop=1200:630:0:60" -q:v 4 static/media/bratz-og.jpg
for n in login caixa clientes produtos financas; do
  ffmpeg -y -i $O/screens/$n.png -c:v libwebp -quality 82 static/media/screens/$n.webp
done
ffmpeg -y -ss $S -to $E -i $O/raw.webm -vf "fps=12,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" media/bratz-demo.gif
```

Check the result: both videos between 15 and 25 seconds
(`ffprobe -v error -show_entries format=duration static/media/bratz-demo.mp4`)
and `static/media` under 4 MB (`du -cb static/media | tail -1`). The GIF in
`media/` is for READMEs and is not served by the site.

## 6. Clean up

```bash
cd ../BratzCORE && docker compose -p bratz-demo down -v
```
