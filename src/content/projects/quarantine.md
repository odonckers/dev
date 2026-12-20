---
title: Quarantine
summary: A JW Login control that hides person-record authorization in a human security incident, while the account still logs in.
work: [watchtower-full-stack]
products: [login]
stack: [dotnet, duende-identityserver, openid-connect]
order: 20
---

Quarantine is for human security incidents where read-only account suspension could put a person at risk.

It temporarily hides the link between the user account and the person record. The account still logs in and looks like a basic account, while authorization that comes from the person record is hidden. Quarantine affects authorization. Authentication stays as it was, and the account stays recoverable.

Anyone involved, even by a phone call, can put the person into the right state, and account access follows that state. Today accounts are actively quarantined roughly within 2 hours of an incident, and can later be unquarantined once safe.

Alongside it is transparent support tooling that shows the user account and the person record details.
