# Deployment runbook (development only)

> Engineering deliverable summary; existing linked records remain authoritative.

For the documented pre-release, use the local Laravel backend `php artisan serve --host=127.0.0.1 --port=18001` and local frontend at `http://localhost:5173`. Configure the documented development proxy target `http://127.0.0.1:18001`.

- Existing Google OAuth, mail, Telegram application credentials, TDLib and per-user sessions remain required; never place secrets in this document.
- Restart only project-specific old reader processes before using the version.
- The release notes record no schema changes or reverse migration for rollback to mvp.1; rebuild frontend after checkout.
- Production TLS, secrets, worker, monitoring and recovery procedures remain planned rather than exercised.

## Source evidence

- [v1.0.0-mvp.2.md](../../../Release-History/v1.0.0-mvp.2.md)
- [.env.example](../../../../../../backend/.env.example)
- [deployment-overview.md](../../deployment-overview.md)
