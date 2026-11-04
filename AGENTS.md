<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture

- Customer storefront pages share one chrome: render page content inside `<SiteLayout>` (src/components/site/SiteLayout.tsx) — it provides the categories drawer context, cart provider, header and footer. Never add a second header/footer to a page.
- All dummy catalog data (categories, subcategories, products, pharmacies + lookup/search helpers) lives in `src/data/catalog.ts`. Pages read it through the helpers so it can be swapped for server queries later without touching page code.
- Code style rule: keep code simple and well-commented so any developer (even an intern) can understand it — plain names, small components, comments explaining intent.
