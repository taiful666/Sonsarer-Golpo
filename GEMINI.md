# সংসারের গল্প / TF Story Studio — instructions for Gemini (read this first)

Owner: Taiful (taiful666). He is **not technical** and reads on a phone. Talk to him in **Bangla**, short and simple.
The same project is also edited by Claude. Both of you work from the **same Google Drive folder `TF STORY -2`**,
so follow the hand-over rules below exactly, or one of you will overwrite the other's work.

## 1. Which file to work on
- In the Drive folder, always take the **newest** ZIP whose name has `latest` or `gemini`
  (e.g. `TF STORY -2 (latest 2026-12-06 1230).zip`). Older ZIPs are history — never start from them.
- Unzip it. The project is inside the folder `TF STORY -2/`.

## 2. What the app is (short)
Bangla story-video maker: plain HTML + JavaScript (no build step, no framework), drawn on a canvas and exported as
MP4. An Android app (Kotlin WebView, folder `android/`) wraps the same web files. Three sections on the start screen
(`home.html`):
- **গল্প** (জীবন পাঠ) → `index.html`
- **এক্সপ্লেনার** → `index.html?part=explainer` (code in `explainer/`)
- **সংসারের গল্প** → `index.html?part=songsar` (code in `songsar/`). **This section must stay fully separate**:
  its own library, settings, logo, used list, quiz chain, thumbnail choices, cloud storage. Never make it share
  stories, keys or rules with the other sections. In `index.html` the switch is `TF_SONGSAR`; per-section keys use
  `LK()`, `CPFX`, `PRO_KIND`.

**The full map of every file and feature is in `CLAUDE.md`** (same folder). Read it before changing anything —
it says where each feature lives. `CODEMAP.md` lists every function with line numbers.

## 3. Rules when you change code
1. `index.html` is ~12,000 lines — search for the part you need, don't rewrite the whole file.
2. Change only what was asked. Keep element ids and `localStorage` key names exactly as they are (saved user data
   depends on them).
3. UI text in Bangla, code comments in English.
4. If you can run Python: `python3 tools/check.py` must print `OK` (syntax check of all JavaScript).
5. A **new top-level web file** must also be added to `.github/workflows/android.yml` (the `cp` line and `paths:`)
   and to `sw.js` FILES, or it won't be in the Android app.
6. **Never** put API keys, passwords or the signing key (`release.jks`) in the code or in Drive.
7. Don't touch `android/`, `.github/`, `tools/` unless the owner asks for an Android-side change.

## 4. How to hand your work back (very important)
1. Make a ZIP of the **whole** project with the same top folder `TF STORY -2/` (all files, not only the changed ones).
2. Inside it, at the top, add or update **`GEMINI-CHANGES.md`**: date, and a short list of what you changed and in
   which files.
3. Name it `TF STORY -2 (gemini YYYY-MM-DD HHMM).zip` and put it in the same Drive folder `TF STORY -2`.
4. Tell the owner (in Bangla): "কাজ শেষ, Drive-এ রেখেছি — Claude-কে বলুন GitHub-এ পুশ করে বিল্ড করতে।"

Claude then takes that ZIP, puts it on GitHub, and GitHub Actions builds the new Android app; the phones update
themselves. You (Gemini) do not push to GitHub and do not build the APK.

## 5. One at a time
Only one AI should work on the code at a time. Before starting, check that no ZIP in the folder is newer than the
one you took. When you finish, hand back (step 4) before the owner asks Claude for more changes.
