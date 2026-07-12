# Ledger

> Money that finally makes sense.

A concept personal-finance app marketing site — part of the
[Nathan AI Solutions](https://github.com/Nayphilim) portfolio.

**Stack:** React Router 7 (framework mode, prerendered), TypeScript.

## About

A calm fintech landing page. The hero balance counts up on load with floating stat chips; as you
scroll the feature section, a sticky phone cross-fades between three app screens (accounts →
budgets → goals) driven by which feature block is in view. Reviews, a security grid, and a
QR download CTA round it out. Prerendered to static HTML by React Router, then hydrated. No
photography — the device UI is all CSS.

## Develop

```bash
npm install
make dev      # React Router dev server (http://localhost:5173)
make lint     # typegen + tsc + prettier
make test     # vitest (count-up + screen-state logic)
make build    # prerendered static build → build/client/
```

## Notes

- Brand, copy, and imagery are fictional concept work for portfolio purposes; not a real product.

## License

Code is released under the [MIT License](LICENSE).
