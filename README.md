# Family Meals — local-first PWA
A static, offline-capable dinner planner. Import your private historical JSON from the app; never commit personal data. The model groups dish variants, fits frequency, weekday, season, recency and repetition coefficients on older entries and validates on a later chronological holdout. Plans and history remain on-device. No external services.
## Deployment
Settings → Pages → Source: GitHub Actions. The workflow tests and publishes the app. Safari → Share → Add to Home Screen.
## Development
Run node --test model.test.mjs and python -m http.server 8000.
