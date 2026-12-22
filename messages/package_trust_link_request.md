# summary

Request a trust link from a package-authoring org to a Verified Partner Business Org (PBO).

# description

A trust link is an org-level trust between your package-authoring org and a Verified PBO, established through a two-way handshake: you request the link from your package-authoring org, and a Verified PBO admin approves it. This trust link is required to distribute packages widely, such as on AgentExchange.

Run this command against your connected package-authoring org, which is either a 1GP packaging org or 2GP Dev Hub. The request starts in the Pending state until the Verified PBO admin approves it. If a trust link already exists, run the package trust link unlink command to remove it before requesting a new one.

# flags.verified-org.summary

Org ID (starts with 00D) of the Verified Partner Business Org to request a trust link to.

# examples

- Request a trust link from your package-authoring org to a Verified PBO:

  <%= config.bin %> <%= command.id %> --verified-org 00Dxx0000001gPLEAY --target-org myAuthoringOrg

# output

Requested a trust link to Verified PBO %s. The request is pending approval by a Verified PBO admin. [Trust link ID: %s]
