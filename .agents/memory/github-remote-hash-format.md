---
name: GitHub remote object format
description: How to write to the connected GitHub repository when the Replit Git transport rejects pushes.
---

The connected GitHub Git transport can advertise SHA-256 for an empty repository while rejecting direct pushes from an isolated local Git repository, even when the local object format is explicitly set. The GitHub integration API successfully writes blobs, trees, commits, and updates existing refs.

**Why:** the Replit-connected Git transport and the GitHub API expose incompatible object-format behavior in this environment.

**How to apply:** when a direct push fails with an object-format error, confirm the remote ref did not change and use the connected GitHub integration API. Before updating an existing branch, verify the current head and use a non-forced fast-forward update; verify the resulting tree afterward.
