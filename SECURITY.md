# Security Policy

## Supported version

Security fixes are applied to the latest version on the `main` branch. This is an early-stage, browser-only demo; there is no hosted production service maintained by this repository.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting for this repository if it is available. If private reporting is not available, open an issue that says only that you have a security report and ask for a private contact channel. Do not publish exploit details, API keys, personal data, or real customer information in a public issue.

Include, through the private channel:

- the affected page or flow;
- steps to reproduce with demo data;
- the impact you observed;
- browser/device details; and
- a suggested fix, if you have one.

## API-key safety

The optional model API key is stored in browser `localStorage` and sent directly to the merchant-configured endpoint. Remote endpoints must use HTTPS; plain HTTP is limited to localhost development. For production use, prefer a restricted, low-limit key or an authenticated backend proxy, and never commit a real key to this repository.
