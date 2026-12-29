<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio
- Portfolio content lives in src/components/portfolio/data.ts; keep copy there, not inline in routes. Why: one place to edit facts.
- Visual identity follows the Hollerix studio brand (cobalt, lime, pink, off-white, graphite; Manrope), as tokens in src/styles.css. Lime and pink only carry graphite text. Why: one brand across portfolio and studio, with readable contrast.
- Publish only confirmed facts; demo data must be labelled fictional. Why: credibility is the point of this site.
- Contact form inserts into contact_messages from the browser (anon insert-only RLS, no reads). Why: no sign-in in this site.
- Hollerix brand files (logo, manual, social, copy) live in marca/hollerix; follow manual-da-marca.pdf for new pieces, and make every punch pattern spell a real word in Hollerith code. Why: the pattern is the brand idea, not decoration.
