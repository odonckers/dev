---
name: Login
tagline: The sign-in product for a large app made of many services.
status: Running
source: closed
org: watchtower
stack: [dotnet, duende-identityserver, openid-connect, razor, angular, kubernetes, datadog, opentelemetry]
order: 20
---

Login is where people sign in to a large app made of many services. Its pages are in Angular and Razor over a .NET backend, with Duende IdentityServer issuing tokens over OpenID Connect so every other service can trust who someone is. It runs and scales on Kubernetes, and reports traces, metrics and logs to Datadog through OpenTelemetry.
