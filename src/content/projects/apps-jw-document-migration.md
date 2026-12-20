---
title: Documents migration
summary: Documents, the legacy product moving from APPS JW to CDH, had its document inbox moved from PHP and freeform wikitext to C# and Cosmos DB.
work: [watchtower-full-stack]
products: [login, documents]
stack: [dotnet, angular]
order: 30
---

Documents is the legacy product moving from APPS JW to CDH. The document inbox side of APPS JW, a decade-old legacy PHP system, moved to C# and Cosmos DB.

APPS JW stored document links and translations as abused, freeform wikitext, including nested tables. A parser turns that wikitext into strict objects. The new inbox rolled out through a beta with essentially no downtime, and filtering, speed and notifications improved.
