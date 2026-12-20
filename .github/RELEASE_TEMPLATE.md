# Syrax v0.1.0

First public preview of the Syrax ecosystem.

## Install

```bash
npm install @syrax_cold/syrax
# or
npm install @syrax_cold/syrax-ui
# or
npm install @syrax_cold/syrax-tools
```

## Compatibility

- React and React DOM 18 or 19.
- Vite applications can consume the UI entries.
- `SeverInfinityList` requires a compatible Next.js 16 App Router environment.
- Consumer applications do not need Tailwind CSS.

## Assets

- `syrax_cold-syrax-ui-0.1.0.tgz`
- `syrax_cold-syrax-tools-0.1.0.tgz`
- `syrax_cold-syrax-0.1.0.tgz`
- `SHA256SUMS.txt`

The complete tarball is not an offline standalone archive: its declared UI and Tools dependencies must be available from npm or from a configured local distribution source.

## Known limitations

- The existing public name `SeverInfinityList` contains a spelling inconsistency; it is preserved for compatibility pending an approved alias strategy.
- This file is a release-notes template. Creating a tag or public GitHub Release remains a separate manual action.
