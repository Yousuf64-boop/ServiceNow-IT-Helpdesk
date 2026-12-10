# ServiceNow IT Helpdesk & Incident Management

A scoped ServiceNow application implementation kit for learning IT service management. Includes native server-side JavaScript, form client scripts, a data model, ACL setup, routing, Flow Designer configuration, dashboard setup and tests.

**Status:** source scripts implemented; 21 local tests passed using mocked ServiceNow APIs. Not yet installed or tested in a Personal Developer Instance (PDI). Workflow, ACL, reports and UI setup require configuration on that instance. This is not a ServiceNow-generated update set or a Studio-importable application export. Do not represent it as a deployed application before completing the setup and acceptance tests.

## Features

- Incident and service request ticket creation and tracking.
- Impact/urgency priority calculation (P1–P5) on the server.
- Controlled ticket lifecycle and resolution notes validation.
- Optional automatic assignment to critical or support teams without overwriting manual assignments.
- Guided notification workflow and dashboard setup.
- Requester, agent and manager access model.

## Architecture

```mermaid
flowchart TD
  A[Requester / Agent form] --> B[Helpdesk Ticket table]
  B --> C[Before business rules]
  C --> D[HelpdeskPolicy script include]
  C --> E[Priority and assignment]
  E --> F[Saved ticket]
  F --> G[Flow Designer notifications]
  F --> H[Reports and dashboard]
```

## Run the local tests

Node.js 18 or later, no npm dependencies required:

```sh
node tests/policy.test.js
```

## Install on ServiceNow

1. Sign in at https://developer.servicenow.com/ and obtain a PDI if available.
2. Follow [Setup guide](docs/setup.md) to create the scoped application and paste the native scripts into the specified records.
3. Follow [Workflow and dashboard](docs/workflow.md) to configure the remaining platform records.
4. Execute [Acceptance tests](docs/acceptance-tests.md) using synthetic data and non-admin test accounts.
5. Export your completed application through ServiceNow's supported source control or update-set mechanism. Do not include credentials, real user data or access tokens in a public repository.

## Platform concepts

ServiceNow Studio / App Engine, business rules, Script Includes, GlideRecord, client scripts, application roles, ACLs, Flow Designer, notifications and reports. Core rule code uses standard JavaScript and native ServiceNow APIs; no external web server is required.

## References

- https://www.servicenow.com/docs/r/api-reference/business-rules-classic/c_BusinessRules.html
- https://www.servicenow.com/docs/r/api-reference/server-api-reference/c_GlideRecordAPI.html
- https://developer.servicenow.com/

Educational project; use a development instance only.
