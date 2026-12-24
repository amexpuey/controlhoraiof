# Project Architecture

- All iframe tools use `useIframeHeight`; keep height measurement and parent messaging centralized there so every embedded tool behaves consistently.
- Excel control workbooks use ExcelJS entirely in the browser and separate reference schedules from real-record conversion; this preserves privacy and prevents planned hours becoming clock-ins.
- Keep Excel validation in the pure recordLogic module and regression tests beside it; workbook generation and the wizard must use the same validation rules.
- Public routes are children of `PublicLayout`, which shows the INWOUT editor disclosure; embedded tools and admin are excluded there so iframes stay clean.
- INWOUT is identified by slug via `isOwnProduct` (never `is_promoted`/`title`), so the "Nuestro producto" label and comparisons read only real data.
- Outbound links in the directory and product pages get their `rel` from `outboundRel` in `src/lib/outboundLinks.ts`; one place keeps the nofollow/sponsored policy consistent.
- Documented product-page content lives in `src/data/solutionProfiles.ts` keyed by slug, each claim pointing to a source; this keeps editorial text out of the shared database.
