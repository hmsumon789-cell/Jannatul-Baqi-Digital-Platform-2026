# Firebase Hosting test scaffold

This folder is an isolated, static-hosting preparation for the custom-domain proof of concept.

## Current state

- `public/index.html` is a static page and does not depend on `google.script.run`.
- `firebase.json` configures Firebase Hosting to publish the `public` directory.
- No Firebase project ID, DNS record, custom domain, production app, or Apps Script production deployment is configured.
- The page deliberately does not call the Apps Script `/exec` URL from the browser. The Apps Script JSON test worked when opened directly, but browser fetch from a separate origin previously returned HTML/redirect content instead of JSON.
- The server-side API Bridge and authentication/tenant security review are still required before any real platform module is moved.

## Next safe steps

1. Create a separate Firebase project for this proof of concept.
2. Install and initialize Firebase CLI locally; select that test project only.
3. From this directory, deploy the static page to the Firebase test hosting site.
4. Verify the Firebase-hosted page loads over HTTPS.
5. Separately build and test a server-side API Bridge with an explicit allowlist. Keep authentication, OTP, session validation, and tenant spreadsheet selection inside the trusted server-side boundary.
6. Do not add production credentials, bridge secrets, or spreadsheet IDs to browser code.
7. Only after API, login, OTP, tenant-isolation, admission, payment, result, and callback tests pass should a custom domain be connected.

## Deploying the static page (after a test Firebase project exists)

Run these commands in this directory using Firebase CLI:

```bash
firebase login
firebase use --add
firebase deploy --only hosting
```

Choose the disposable test Firebase project, not a production project. This scaffold alone does not connect Google Sheets or make the custom domain live.
