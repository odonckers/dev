---
name: JW Login
tagline: The single authentication entry point for Watchtower, backed by Duende IdentityServer.
status: Running
source: closed
org: watchtower
stack: [dotnet, duende-identityserver, openid-connect, razor, angular, kubernetes, datadog, opentelemetry]
order: 20
---

JW Login is the single authentication entry point for Watchtower. Its pages are in Angular and Razor over a .NET backend. Duende IdentityServer issues tokens over OpenID Connect, so every other service can trust who someone is. It runs and scales on Kubernetes, and reports traces, metrics and logs to Datadog through OpenTelemetry.

I am one of two maintainers, as a Senior Software and Product Engineer in Systems. The goals of that work are constant uptime, self-healing and security. On a security-conscious team I guided a pragmatic adoption of AI development.

## Passkeys

Passkeys came before Quarantine. The work was early adoption of passkeys as a primary and two-factor authentication method, replacing insecure security questions.

The people this solved for included users in regions, including Africa, with poor reception and no authenticator apps, whose devices already supported OS-level passkeys. The rollout followed industry standards, with in-flow upsells and a passkey test flow. Daily passkey adoption reached 80%.

## Quarantine

Quarantine is for human security incidents where read-only account suspension could put a person at risk.

It temporarily hides the link between the user account and the person record. The account still logs in and looks like a basic account, while authorization that comes from the person record is hidden. Quarantine affects authorization. Authentication stays as it was, and the account stays recoverable.

Anyone involved, even by a phone call, can put the person into the right state, and account access follows that state. Today accounts are actively quarantined roughly within 2 hours of an incident, and can later be unquarantined once safe.

Alongside it we built transparent support tooling that shows the user account and the person record details.

## Documents

Documents is the legacy product moving from APPS JW to CDH. The document inbox side of APPS JW, a decade-old legacy PHP system, moved to C# and Cosmos DB.

APPS JW stored document links and translations as abused, freeform wikitext, including nested tables. I built a parser that turns that wikitext into strict objects. The new inbox rolled out through a beta with essentially no downtime, and filtering, speed and notifications improved.

## Later work

Later work on JW Login includes Datadog and OpenTelemetry observability, the logging move from Splunk and Graylog to Datadog, step-up authentication, the AI sidebar, and the shared C# libraries under the services. 107 services consume the C# packages and frameworks. The sidebar transition is ongoing, and teams are actively working on it today. In late November 2026 I moved onto the translation project under Systems, still as Senior Software and Product Engineer, with the identity and web development disciplines.
