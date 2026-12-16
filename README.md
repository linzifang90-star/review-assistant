# Review Assistant / 好评助手

[![CI](https://github.com/linzifang90-star/review-assistant/actions/workflows/ci.yml/badge.svg)](https://github.com/linzifang90-star/review-assistant/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**English:** Review Assistant is a compliance-first, single-file web app that helps small local merchants collect honest customer feedback. Customers choose their own rating, items, tags, and words; the app turns only those selected facts into an editable draft. It never posts a review automatically, never presets a five-star rating, and routes 1–2 star feedback privately to the merchant instead of steering it into a public review.

**中文：** 好评助手是一款合规优先的单文件网页应用，帮助小型本地商家收集真实顾客反馈。评分、菜品/项目、标签和原话都由顾客自己选择，应用只把这些已选事实整理成可编辑草稿；不自动发布、不预设五星，1–2 星反馈只进入商家私下反馈，不引导公开评价。

> Project status: early-stage public demo. The current version runs entirely in the browser and stores demo/application data in `localStorage`; it is not yet a multi-tenant production service.

## Live demo / 在线体验

- Demo: https://review-booster-5t9k6i3tj48.qoder.zone
- Customer flow: open the demo, choose a store, and follow the four-step review flow. Demo order suffixes are shown in each store's demo-data section.
- Merchant demo login: phone `13800000000`, code `123456`.

The demo credentials and stores are sample data only. Do not use them for a real business deployment.

## Why this exists / 为什么做这个项目

Small merchants often need customer reviews, but asking customers to write one can easily turn into staff writing the review for them. That is neither trustworthy nor compliant. Review Assistant lowers the writing burden while keeping the customer in control:

1. The customer scans a store QR code.
2. An order suffix is checked so one order can be reviewed once in the demo flow.
3. The customer selects a rating, items/services, tags, and optional original words.
4. A local template or an optional OpenAI-compatible model drafts text from only those selected facts.
5. The customer reviews, edits, copies, and publishes the text themselves.

## Compliance principles / 合规原则

- **No automatic posting:** drafts go to the customer's clipboard; publishing is done by the customer.
- **No preset rating:** the customer chooses the stars, tags, and wording.
- **No fabricated details:** model output is checked against the selected items/tags and rating sentiment; failures fall back to a clearly labelled local template.
- **Low ratings stay private:** 1–2 star feedback is shown as private merchant feedback, not pushed toward public platforms.
- **No incentives for positive reviews:** the project does not implement cashback, gifts, or rewards tied to a positive rating.

## Features / 功能

- Merchant console with store creation/editing, QR codes, links, and review funnel statistics.
- Customer four-step flow: order check, experience selection, draft generation, copy/publish.
- Local, offline draft generation with fabrication checks.
- Optional OpenAI-compatible `/chat/completions` endpoint configured by the merchant.
- Single-file deployment with no build step and no runtime dependencies.

## Run locally / 本地运行

Open `index.html` directly in a browser, or serve the directory with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Test / 测试

The test suite uses Node's built-in test runner and has no package dependencies:

```bash
npm test
```

It checks the embedded JavaScript syntax, compliance guardrails, HTTPS endpoint policy, repository documentation, and stale-artifact cleanup. `test/mock-llm.mjs` provides a local mock OpenAI-compatible endpoint for manual integration testing:

```bash
node test/mock-llm.mjs
```

## Optional model configuration / 可选模型配置

By default, drafts are generated locally. A merchant may configure an OpenAI-compatible endpoint, model name, and API key in the merchant console.

Security notes:

- Remote endpoints must use **HTTPS**. Plain HTTP is accepted only for `localhost` / `127.0.0.1` development endpoints.
- The API key is stored in the browser's `localStorage` and sent directly from the browser to the configured endpoint. Anyone with access to that browser profile may be able to extract it.
- For production, use a restricted, low-limit key or put the model call behind your own authenticated backend proxy. Do not embed a production key in `index.html`.

## Project structure / 项目结构

```text
.
├── index.html                  # Complete single-file application
├── test/
│   ├── mock-llm.mjs            # Local mock model endpoint
│   └── static-checks.test.mjs  # Dependency-free automated checks
├── .github/workflows/ci.yml    # GitHub Actions CI
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE
```

## Roadmap / 路线图

- [ ] Add browser-level end-to-end tests for the customer and merchant flows.
- [ ] Split the single file into maintainable modules while keeping a static deployment option.
- [ ] Add an optional backend for real order verification, accounts, and multi-device data.
- [ ] Add data export/import and clearer merchant privacy controls.
- [ ] Publish versioned releases with migration notes.

## Contributing / 参与贡献

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes, and report security problems according to [SECURITY.md](SECURITY.md).

## License / 许可证

MIT License. See [LICENSE](LICENSE).
