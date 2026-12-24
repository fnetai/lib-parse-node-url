import { test, expect } from 'bun:test';
import parseNodeUrl from '../.workspace/bun/dist/default/esm/index.js';

const parts = (parsed) => parsed && {
  protocol: parsed.protocol, host: parsed.host, pathname: parsed.pathname, query: parsed.query, hash: parsed.hash
};

// The references a flow gives to the library it calls, as the Flownet CLI reads them.
test('splits a node reference into its protocol and its name', () => {
  expect(parts(parseNodeUrl({ url: 'src:index' }))).toMatchObject({ protocol: 'src:', pathname: 'index' });
  expect(parts(parseNodeUrl({ url: 'src:sub/dir/node' }))).toMatchObject({ protocol: 'src:', pathname: 'sub/dir/node' });
  expect(parts(parseNodeUrl({ url: 'npm:@fnet/list-files' }))).toMatchObject({ protocol: 'npm:', pathname: '@fnet/list-files' });
  expect(parts(parseNodeUrl({ url: 'use:helper' }))).toMatchObject({ protocol: 'use:', pathname: 'helper' });
  expect(parts(parseNodeUrl({ url: 'node:fs' }))).toMatchObject({ protocol: 'node:', pathname: 'fs' });
});

test('leaves the protocol empty when the reference has none', () => {
  expect(parts(parseNodeUrl({ url: '@fnet/list-files' }))).toMatchObject({ protocol: '', pathname: '@fnet/list-files' });
  expect(parts(parseNodeUrl({ url: 'my-node' }))).toMatchObject({ protocol: '', pathname: 'my-node' });
});

test('reads a web address in full', () => {
  expect(parts(parseNodeUrl({ url: 'https://a.example:8808/x?y=1#z' }))).toEqual({
    protocol: 'https:', host: 'a.example:8808', pathname: '/x', query: '?y=1', hash: '#z'
  });
});

test('resolves a relative reference against baseUrl', () => {
  expect(parseNodeUrl({ url: 'x', baseUrl: 'https://ex.com/a/' }).href).toBe('https://ex.com/a/x');
});

test('parses the query into an object when parser is true', () => {
  expect(parseNodeUrl({ url: 'https://a.example/x?y=1', parser: true }).query).toEqual({ y: '1' });
});

test('answers null when there is no url', () => {
  expect(parseNodeUrl({ url: '' })).toBeNull();
  expect(parseNodeUrl()).toBeNull();
});
