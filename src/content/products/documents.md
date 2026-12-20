---
name: Documents
tagline: The legacy product moving from APPS JW to CDH. Its document inbox moved from PHP and freeform wikitext to C# and Cosmos DB.
status: Shipping
source: closed
org: watchtower
stack: [dotnet, angular]
order: 21
---

Documents is the legacy product moving from APPS JW to CDH. APPS JW is a decade-old legacy PHP system. The document inbox side of it moved to C# and Cosmos DB as work on JW Login.

Document links and translations lived in abused, freeform wikitext, including nested tables. A parser turns that wikitext into strict objects. The new inbox rolled out through a beta with essentially no downtime, and filtering, speed and notifications improved.

The product had also run on a short-lived stopgap built to be deleted: the front end moved first, and the data stayed until it could be retired with the old product.
