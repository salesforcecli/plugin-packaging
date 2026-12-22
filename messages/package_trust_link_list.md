# summary

List the requests to establish trust links between package-authoring orgs and a Verified Partner Business Org (PBO).

# description

Run this command against a Verified PBO to list inbound trust link requests from package-authoring orgs (1GP packaging orgs or 2GP Dev Hubs). To distribute packages widely (such as on AgentExchange), package-authoring orgs are required to have a trust link with a Verified PBO.

Results include the request ID, requesting user, package-authoring org ID, status, and request date. Use --status to filter.

The package-authoring org’s name and its packages aren’t returned. To approve, deny, or revoke a request, use either the request ID or the package-authoring org ID.

# examples

- List all inbound trust link requests in the target Verified PBO:

  <%= config.bin %> <%= command.id %> --target-org pbo@example.com

- List only pending requests:

  <%= config.bin %> <%= command.id %> --target-org pbo@example.com --status pending

- List accepted (approved) links as JSON:

  <%= config.bin %> <%= command.id %> --target-org pbo@example.com --status approved --json

# flags.status.summary

Filter results by request status: pending, approved, declined, or revoked.

# flags.status.description

If you omit this flag, requests with all statuses are returned.
