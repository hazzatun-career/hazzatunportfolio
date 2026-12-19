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

## Portfolio architecture

- Keep editable CV profile, professional projects, skills, employment, education, and sample documentation in a browser-safe data module so personal content can be replaced without changing presentation.
- Use a single scrolling portfolio at `/` with accessible section anchors because the brief explicitly requests smooth section navigation; keep reusable presentation in portfolio components.
- Contact submissions use a validated public server function with server-only inserts into a locked contact_submissions table; email notifications are added only after sender verification to avoid claiming nonexistent delivery.
- CV controls check for a real PDF at the configured URL before downloading so an unavailable file never produces a fake CV or broken navigation.
- Serve the verified CV from public/cv.pdf and derive its link from import.meta.env.BASE_URL so the download remains portable to subdirectory hosting.
- Keep employer categories for CV projects and a separate automation category for supplied automation work; optional project-specific details render independently of employer-level responsibilities so automation work never implies unverified employment.
- Keep illustrative documentation separate from professional project records; local sample downloads must never imply production evidence or contact delivery.
