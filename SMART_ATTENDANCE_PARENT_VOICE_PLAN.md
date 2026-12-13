# Smart Madrasa Attendance, Parent Portal & Voice Notification Plan
**Project:** Jannatul Baqi Digital Platform  
**Date:** 2026-12-13  
**Status:** Planning baseline on isolated test branch only

## Safety boundary
- Work only on branch `smart-attendance-parent-voice-test-2026-12-13`.
- Do not change the production/default branch, live Apps Script deployment, production Google Sheets, login flow, or real student/guardian data.
- Use a separate empty test spreadsheet and a separate Apps Script test copy before any backend integration.
- Do not deploy to production as part of this work.

## Verified existing structures
- Existing `ATTENDANCE` sheet columns: `Serial, AttendanceID, StudentID, Date, Status, Class, Branch, Note, CreatedAt`.
- Existing `SMS_QUEUE` sheet columns: `Serial, QueueID, Mobile, Message, Status, Provider, SentAt, CreatedAt`.
- Existing dashboard statistics already expose today's present/absent attendance counts.
- Therefore, extend and reuse these structures where safe; do not create duplicate attendance or SMS modules.

## Planned delivery phases
1. **Smart attendance:** teacher-facing mobile-friendly attendance entry, date/class/branch filtering, duplicate-submission prevention, daily class summary, and audit trail.
2. **Parent portal:** secure guardian login and student-linked view for attendance, results, notices, and payment status. A guardian must only see the student(s) explicitly linked to that guardian.
3. **Notifications:** queue-based SMS first; voice-call notifications behind a provider adapter. Include opt-in/consent, retry limits, delivery status, quiet hours, and per-tenant usage/cost tracking.
4. **Bengali voice:** evaluate a licensed Bengali TTS voice with a clear, warm, professional delivery matching the reference clip's general presentation. Do not clone or imitate the identifiable speaker's voice unless documented permission is provided. Store provider/voice configuration per tenant; keep message text editable and test pronunciation of names, dates, amounts, and madrasa terms.
5. **Tenant isolation:** all attendance, guardian links, notification queue records, voice settings, and usage records must be tenant-scoped and checked server-side.

## Acceptance checks before any live release
- Teacher cannot submit duplicate attendance for the same student/date/session.
- Guardian cannot access another student's records by changing IDs or URLs.
- Notification is sent only to a verified, consented guardian contact.
- SMS/voice failures are logged and retried safely without duplicate calls.
- Tenant A cannot read or modify Tenant B data.
- Mobile, tablet, and desktop layouts are tested.
- Production branch, sheets, and deployment remain unchanged until explicit approval.
