---
name: WMS
tagline: The warehouse management system on Zebra devices in the Watchtower printery.
status: Running
source: closed
org: watchtower
stack: [android, kotlin, jetpack-compose]
order: 22
---

WMS is the Warehouse Management System for the Watchtower printery. It is an Android app on Zebra devices (WT5400, TC21 and TC22). The primary work is inventory, barcode scanning and package inventory.

I helped migrate WMS from Xamarin to Jetpack Compose and built new features. There was no dedicated designer, so I owned the UI design direction, enforced design-system consistency, and tested the app rigorously.

I built a Redux-like UI state class that snapshots the screen, and paired it with an in-app feedback button. A report captured network stats and tests, warehouse location, receiver pings and server logs, so a developer could reproduce the exact user state locally and tell an API or server bug from an app bug. I worked forward-deployed on the printery floor with the people using the app.

WMS sits with two other printery warehouse apps on the same devices: WPS and Stock Count.
