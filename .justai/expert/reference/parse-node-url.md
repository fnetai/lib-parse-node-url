---
tags:
  - parse-node-url
  - reference
  - url
  - url-parse
  - node

summary: |
  The reference for `@fnet/parse-node-url`: a Flownet node that parses a URL with url-parse
  and returns its parts (protocol, host, pathname, query, hash, href). The Flownet CLI uses it
  to read the reference of a library a node or flow uses: `src:name`, `npm:@scope/pkg`,
  `use:name`, `node:name`, or a bare name that takes the project's default protocol. Covers
  the input (url, baseUrl, parser), what it returns, null for an empty url, how to build and
  test it, and the npm name: the old @flownet/lib-parse-node-url stays on npm and gets no
  updates.

queries:
  # Questions
  - "How does the Flownet CLI tell a src: library from an npm: library?"
  - "What does parse-node-url return for a reference with no protocol?"
  - "Does parse-node-url check that a URL is valid?"
  - "Should I use @flownet/lib-parse-node-url or @fnet/parse-node-url?"

  # Noun/keyword phrases
  - "parseNodeUrl url baseUrl parser"
  - "src: npm: use: node: library reference"

  # Imperative/task forms
  - "Resolve a relative URL against a base URL"
---

# `@fnet/parse-node-url`

## What it is for

A node or a flow names the libraries it uses by a short reference. The reference has a
protocol and a name: `src:helper` is a file of the project, `npm:@fnet/list-files` is a
package. This node splits such a reference, or any URL, into its parts. One call, one
answer, no network: the same string always gives the same parts.

## Input

| Field | | |
|---|---|---|
| `url` | required | the string to split |
| `baseUrl` | none | resolve `url` against it |
| `parser` | none | given to url-parse: `true` parses the query into an object, a function parses it your way |

## What it returns

The url-parse object, or `null` when `url` is empty or missing.

```js
import parseNodeUrl from '@fnet/parse-node-url';

parseNodeUrl({ url: 'npm:@fnet/list-files' });
// { protocol: 'npm:', host: '', pathname: '@fnet/list-files', query: '', hash: '', href: 'npm:@fnet/list-files', ... }

parseNodeUrl({ url: 'my-node' });          // protocol: '', pathname: 'my-node'
parseNodeUrl({ url: 'x', baseUrl: 'https://ex.com/a/' }).href;   // 'https://ex.com/a/x'
parseNodeUrl({ url: 'https://a.example/x?y=1', parser: true }).query;   // { y: '1' }
```

It does not check that a string is a valid URL. Any non-empty string is split.

## Who composes it

The Flownet CLI (`fnetai/cli`) imports it as `@flownet/lib-parse-node-url`:

- **The libraries of a flow** (`src/builder/runtimes/bun/flow-builder.js`, `findAtomLibrary`):
  each library a flow uses is read with it. With no protocol, the project's protocol is used.
  Then `protocol` decides:
  - `src:` reads `src/<pathname>.js` and finds its npm imports with `@fnet/parse-imports-js`;
  - `npm:` reads the package name and subpath from `pathname`;
  - `use:` and `node:` name a function or a node by `pathname`.
- **The libraries of a node** (`src/builder/runtimes/bun/node-builder.js`, `findAtomLibrary`):
  the same for `src:`. `ac:` (the earlier Atom) is refused with a message since 1.36.0.

## The npm name

The node was published as `@flownet/lib-parse-node-url` (last version 0.1.18). From its next
release it is published as `@fnet/parse-node-url`. The old name stays on npm and gets no more
updates. The CLI moves to the new name in a change of its own.

The deploy target (`fnet/targets.yaml`, `npm-publish`) carries the version on: the first
`@fnet/parse-node-url` release is 0.1.19.

## Build, test and run

```sh
fnode build          # builds .workspace/bun/dist (esm and cjs); no cli (features.cli: false)
bun test test        # test/parse-node-url.test.js
```

The test checks the references the CLI reads (`src:`, `npm:`, `use:`, `node:`, none), a web
address, `baseUrl`, `parser: true`, and `null` for an empty `url`.

The runtime is node (no `runtime:` in `fnode.yml`); a move to bun is step 2 of fnetai/cli#196.

## Limits

- **No validation.** `null` means only "no url". A wrong reference is split like a right one;
  the caller checks the protocol.
- **A version in an npm reference stays in the pathname.** `npm:@fnet/x@^0.1` gives
  `pathname: '@fnet/x@^0.1'`; the caller splits it.
