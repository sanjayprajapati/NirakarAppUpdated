# Batch 4A — account and payment UI
Overlay only these three screens on the working Batch 3C project. No package.json, native dependencies, patches or authentication changes. Run npx tsc --noEmit locally.
Existing API contracts reused: GET user/me, PATCH user/update-profile (name), GET payments/history (donations), GET membership/history (memberships). Amount display retains existing paise convention. Verify against backend.
Payment and renewal deliberately disabled: backend order creation, checkout, signature verification, webhook and membership plan contracts not supplied. Email/mobile read-only; photo upload not implemented. Account deletion links to existing website; verify page and actual deletion process. No simulated payment success.
