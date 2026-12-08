# Custom Domain / API Bridge — Experimental Design

Status: design checkpoint only. This file does not change the live Apps Script deployment, source HTML, backend, Google Sheets, or account data.

Experimental branch: `poc/custom-domain-frontend`
Baseline frontend: `20000+HTML.txt` — 21,889 lines, blob SHA `21355663ddb7c71ed180d358bd0b94625484be7c`
Baseline backend: `5000+ GS.txt` — 6,599 lines, blob SHA `ebfa29cccf81d1f977be642fe9e9be9ef8e5f8da`

## 1. Confirmed current architecture

- The app is currently returned by Apps Script `doGet(e)`; it serves the main Index page and generated public pages for admission, payment, result, online service, and document verification.
- The backend currently has no `doPost(e)` API endpoint.
- The frontend contains 22 direct `google.script.run` references, in addition to a shared `call(fn, ...args)` helper that dynamically invokes many Apps Script functions.
- Authentication uses username/password, email OTP for Super Admin, and server-side session records in Apps Script Cache + Script Properties. Sessions have a six-hour lifetime and are checked against a per-user session version.
- Tenant spreadsheet selection is performed server-side after validating the session. The browser must never supply a tenant spreadsheet ID.
- Public pages and private dashboard calls are mixed in the current HTML. They cannot safely be moved by changing the domain name alone.

## 2. Required target

- Public URL: `https://www.jannatulbaqi.com` and `https://www.jannatulbaqi.com/...`
- Firebase Hosting (or equivalent static hosting) owns the custom domain and HTTPS.
- A same-origin server API (Cloud Run / Cloud Functions) acts as a server-side bridge.
- Apps Script remains the system of record for business logic and the existing Google Sheets database during this migration.
- The browser never receives a bridge secret, Apps Script secret, service-account key, or privileged Google credential.
- All account/tenant authorization remains enforced by Apps Script; the bridge must not decide tenant access.

## 3. Critical compatibility constraint

A Firebase-hosted page does not automatically receive the Apps Script HTML Service object `google.script.run`. A normal browser `fetch()` call to Apps Script is not a safe drop-in replacement because of cross-origin behavior, Apps Script redirects, HTML Service sandbox behavior, and session/authentication semantics.

Therefore, do not replace the current frontend with a static Firebase page until a compatibility proof verifies:
1. Apps Script HTML output can be served or rebuilt under the custom origin without breaking forms, scripts, popups, and generated pages.
2. The API bridge can securely invoke the existing backend functions.
3. Every direct `google.script.run` call and every shared `call()` invocation is covered by an explicit, reviewed RPC allowlist.
4. Login, OTP, session renewal/check, logout, and tenant isolation pass tests.
5. Public admission, payment, results, online services, QR links, and payment callbacks work on the custom domain.

## 4. API bridge security contract

Proposed request shape (server-to-server only):

```json
{
  "version": 1,
  "requestId": "unique-request-id",
  "action": "login",
  "args": ["username", "password"]
}
```

Security requirements:
- The browser calls only the same-origin Hosting API. It never calls the Apps Script API with a shared secret.
- The bridge stores the Apps Script endpoint and bridge secret in server-side secret storage.
- Apps Script validates the bridge secret before dispatching any action.
- Dispatch is by an explicit allowlist, never arbitrary `this[action]`, `eval`, or user-selected function names.
- Authentication/session checks remain inside the existing Apps Script functions.
- Never log passwords, OTP values, session tokens, bridge secrets, payment credentials, or personal documents.
- Add request size limits, method validation, rate limits, and safe error responses.
- Use a separate test Apps Script deployment and test spreadsheet before any production connection.

Initial authentication actions to prove (not yet enabled):
- `login(username, password)`
- `verifyLoginOtp(token, username, code)`
- `checkSession(token)`
- `logout(token)`

Other functions must be added only after inventory and authorization classification. Public functions, authenticated functions, Super Admin-only functions, and payment/webhook functions require separate review.

## 5. Implementation sequence and stop gates

### Phase A — Compatibility proof
- Build a disposable test deployment and test spreadsheet copy.
- Prove the server-to-server Apps Script request/response path with a harmless health-check action.
- Prove HTML delivery and a browser-side RPC shim on a non-production test hostname.
- Do not touch the current production deployment or production spreadsheet.

### Phase B — Authentication proof
- Add only the reviewed authentication actions to the test bridge.
- Verify OTP, six-hour session behavior, logout, expired sessions, and forced logout.
- Verify that a madrasa user cannot read another tenant's spreadsheet by altering browser arguments.

### Phase C — Function inventory and migration
- Inventory every frontend server call and classify its authorization level.
- Add explicit API routes and tests in small groups.
- Verify all public pages and payment integrations independently.

### Phase D — Domain and cutover
- Only after all gates pass: connect the purchased domain to Hosting, verify HTTPS, test `www` and apex behavior, then plan a reversible cutover.
- Keep the existing Apps Script URL and deployment available as rollback until the user confirms the custom-domain app works.

## 6. Current checkpoint

This commit adds documentation only. No production code, Apps Script deployment, DNS, Firebase project, Google Sheets, user accounts, or secrets have been changed. The next code change must be made only after the test environment and bridge-secret setup are available.
