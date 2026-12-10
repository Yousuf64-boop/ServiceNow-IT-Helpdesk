# Acceptance test checklist (PDI)

Local tests verify only the mocked script logic. The following are **pending** until performed in an actual instance. Record actual result, date and screenshot/log evidence for each; never fabricate evidence. Use fictional tickets and test users.

| ID | Test | Expected |
|---|---|---|
| T01 | Requester creates own incident | Saved; New; number generated |
| T02 | Requester creates for another user via form/API | Denied or corrected to self according to configured policy |
| T03 | Requester reads another user's record via URL/API | Denied |
| T04 | Requester edits priority/status or deletes record | Denied |
| T05 | Agent creates service request on behalf of requester | Saved |
| T06 | Impact 1, urgency 1 | Priority 1 and configured critical group if unassigned |
| T07 | Impact 3, urgency 3 | Priority 5 and configured support group if unassigned |
| T08 | Manual group assigned | Group retained when priority changes |
| T09 | Invalid impact or empty summary submitted by API | Rejected |
| T10 | New -> Closed | Rejected |
| T11 | New -> In Progress -> Resolved without resolution | Final step rejected |
| T12 | Resolve with notes -> Closed | Saved |
| T13 | Agent views and updates ticket; agent tries delete | Update allowed, delete denied |
| T14 | Manager access | Can manage and delete synthetic tickets |
| T15 | Acknowledgement and critical alert | Expected notification records only |
| T16 | Resolved/closed notification; unrelated update | Notification only on intended state transition |
| T17 | Dashboard counts and filters | Match source records and role restrictions |
| T18 | Closed -> New | Rejected |
| T19 | UI Builder optional record list/detail | Correct data and access restrictions if configured |

Export the application from the PDI only after passing the relevant checks; inspect export for sensitive information. Store screenshots of your own actual work with instance identifiers and personal details redacted.
