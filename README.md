# tscanary fixture: duplicates-public

Identical scannable content to `duplicates`, but synced to a **public** GitHub
repo at `raisaac-default/tscanary-fixture-duplicates-public` so the
`tscanary-dashboard.vercel.app/public/<org>/<repo>` happy-path can be
end-to-end verified.

The companion `duplicates` fixture stays `internal` so the license-gate path
remains testable on the same scannable content.

Expected tscanary findings on a scan (same as `duplicates`):

- `BND002` Duplicate Public API on `formatCurrency`, `parsePrice`
- `BOD001` Equivalent Bodies on the same pair

Sync with:

```
node fixtures/scripts/sync-to-github.mjs duplicates-public --visibility public
```
