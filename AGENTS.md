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

- Keep treatment education in a typed content module and render it through a shared accessible disclosure component; this separates medical copy from presentation and keeps both care categories consistent.
- Render all homepage options through a shared HomePage component with separate alternative openings and scoped themes; this preserves the original page while keeping clinic content and commerce consistent.
- Keep Resend enquiry credentials and configurable address fallbacks inside the existing server-only enquiry handler; this prevents browser exposure and duplicate email paths.
