# Contributing

Thanks for helping improve Review Assistant.

## Before you start

- Search existing issues before opening a new one.
- For a large change, open an issue first so the approach can be discussed.
- Keep the compliance principles intact: no automatic posting, no preset ratings, no fabricated review details, and no incentives tied to positive reviews.

## Local development

The application is a single `index.html` file with no build step. Open it directly or run:

```bash
python3 -m http.server 8000
```

Run the automated checks before submitting:

```bash
npm test
```

For manual model-integration testing, start the mock endpoint in another terminal:

```bash
node test/mock-llm.mjs
```

## Pull requests

- Keep each pull request focused on one change.
- Explain the user-visible behaviour change and how you tested it.
- Update `README.md` and `CHANGELOG.md` when behaviour or setup changes.
- Do not commit API keys, real customer data, generated site bundles, or local editor/agent memory files.
- Screenshots are helpful for UI changes; remove any real phone numbers, order details, or credentials first.

## Reporting bugs

Include the browser and device, the page/flow, steps to reproduce, expected behaviour, actual behaviour, and any console error. Use demo data only.
