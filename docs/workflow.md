# Workflow Designer / Flow Designer, notifications and reports

These records are configuration instructions, not already-deployed flows. Create them in the application scope using the platform UI. For each flow verify run-as context and table access. Use synthetic recipients in a PDI and avoid sending external mail unless authorized.

## Flow 1: ticket acknowledgement and critical alert

- Trigger: record created on Helpdesk Ticket.
- Action: Send Email (or configure a platform notification): recipient Requested for.Email; subject `Helpdesk ticket received: [Number]`; body include the ticket identifier and summary only, no sensitive description.
- If Priority is 1: send a separate alert to a configured synthetic support mailbox; never accept an arbitrary recipient from user input.
- Activate only after reviewing and testing with a fake ticket. If outbound email is disabled, check generated email logs, not delivery.

## Flow 2: status notification

- Trigger: record updated, condition Status changes to Resolved or Closed; configure trigger to run for every matching update, not unrelated changes. Use a condition comparing previous/new values if available in the release.
- Action: send notification to Requested for.Email including ticket number, current state and a link to the record. Do not include sensitive resolution notes in email.
- Test reopening and resolving again; verify one notification per matching state change, no duplicates from unrelated field edits.

## Dashboard

Create a dashboard in the application, accessible to agent/manager roles. Add reports on the actual ticket table:

| Report | Visualization | Filter/group |
|---|---|---|
| Open queue | Single score | Status new, in_progress or on_hold |
| Critical queue | Single score | Priority 1; open statuses |
| By status | Bar | Group by status |
| By priority | Donut | Open statuses; group by priority |
| By assignment | Bar | Open statuses; group by assignment group |
| Unassigned | List | Open statuses and assignment group empty |

Use platform report/dashboard sharing and verify access with impersonation. For an optional UI Builder workspace, configure a record list and record detail page against the same table and check ACL enforcement. Do not claim a workspace has been built merely from these instructions.
