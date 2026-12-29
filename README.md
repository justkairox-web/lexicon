# Ventera

A personal dictionary PWA (the repo is still called `lexicon`): add words (with or without meanings),
quiz yourself with flashcards, multiple choice, or write-a-sentence with AI feedback.
Dark, minimal, phone-first: deep wine and indigo halftone sky with gold stars.

- `public/` the app (index.html, service worker, manifest, icons, bundled fonts)
- `api/dict_sync.py` cloud sync through Upstash Redis
- `api/dict_check.py` Quill, the AI (Nvidia): sentence checks and word lookups for voice or typed words. It tries your `NVIDIA_MODEL` first, then a short fallback list,
  and the app shows the real error if every model fails.

## Environment variables (Vercel > Settings > Environment Variables)

| Name | What it is |
|---|---|
| `JARVIS_PASSWORD` | The password you type into the app's Settings |
| `NVIDIA_API_KEY` | Your build.nvidia.com key (powers sentence feedback). Needs the Production environment ticked, and Preview too if you test on previews |
| `KV_REST_API_URL` | Upstash Redis REST URL |
| `KV_REST_API_TOKEN` | Upstash Redis REST token |

Optional: `NVIDIA_MODEL` to choose the model tried first.

## Notes

- Fonts are bundled in `public/fonts` (Instrument Serif and Manrope, both SIL Open Font License, see `OFL.txt`).
  To change fonts, edit the `--serif` and `--sans` lines at the top of `public/index.html`.
- Saved words use the storage keys `lexicon.v1` (phone) and `lexicon:words` (cloud). They keep the old name on
  purpose so nothing already saved is lost after the rename.
- After the rename, remove the installed PWA from the home screen and add it again to refresh the icon and name.
