---
tags:
  - parse-node-url
  - flownet
  - index
  - node
  - url

summary: |
  The index for `fnetai/lib-parse-node-url` (`@fnet/parse-node-url`, formerly
  `@flownet/lib-parse-node-url`): a Flownet node that splits a URL, or a library reference such
  as `src:helper` or `npm:@fnet/list-files`, into its parts with url-parse. The Flownet CLI
  reads the protocol and the name of a library a node or flow uses with it.

queries:
  # Questions
  - "What is @fnet/parse-node-url?"
  - "How does the Flownet CLI read src: and npm: references?"
  - "What happened to @flownet/lib-parse-node-url?"

  # Noun/keyword phrases
  - "parse-node-url"
  - "node url protocol src: npm: use: node:"

  # Imperative/task forms
  - "Split a library reference into protocol and name"
---

# `@fnet/parse-node-url`

A Flownet node that splits a URL into its parts. In Flownet the URL is mostly a reference to a
library: `src:helper`, `npm:@fnet/list-files`. The protocol says where the library is, and the
pathname is its name.

| Document | What it answers |
|---|---|
| [reference/parse-node-url.md](expert/reference/parse-node-url.md) | The input, the parts it returns, how the Flownet CLI reads a library reference with it, how to build and test it, and the move from `@flownet/lib-parse-node-url` to `@fnet/parse-node-url`. |

Sources synced with it: `src/` (the node).
