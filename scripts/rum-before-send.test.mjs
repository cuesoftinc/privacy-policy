// Static pages set no CSP, so every csp_violation RUM event comes from a policy injected in front of the page.
//   node --test scripts/rum-before-send.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';

const SOURCE = readFileSync(
  path.join(import.meta.dirname, '../templates/rum.js'),
  'utf8',
);

function initOptions(hostname = 'handbook.cuesoft.io') {
  const calls = [];
  const sandbox = {
    document: {
      getElementById: () => ({
        textContent: JSON.stringify({
          applicationId: 'app',
          clientToken: 'token',
          site: 'datadoghq.com',
          service: 'svc',
          version: '1.0.0',
          host: 'handbook.cuesoft.io',
        }),
      }),
    },
    location: { hostname },
    window: {},
  };
  sandbox.window.DD_RUM = { init: (options) => calls.push(options) };
  vm.runInNewContext(SOURCE, sandbox);
  return calls;
}

const beforeSend = initOptions()[0].beforeSend;

test('rum is initialised on the live host only', () => {
  assert.equal(initOptions().length, 1);
  assert.equal(initOptions('localhost').length, 0);
});

test('every csp_violation error is dropped', () => {
  const cases = [
    { message: 'csp_violation: script-src blocked' },
    { message: 'csp_violation: x', csp: { disposition: 'enforce' } },
    { message: 'csp_violation: x', csp: { disposition: 'report' } },
    {
      message: 'csp_violation: x',
      stack: 'report-uri https://example.com/csp',
    },
    { message: 'csp_violation: x', stack: 'report-to csp-reporting.cloud' },
  ];
  for (const error of cases)
    assert.equal(beforeSend({ type: 'error', error }), false, error.message);
});

test('other events are kept', () => {
  assert.equal(
    beforeSend({ type: 'error', error: { message: 'TypeError: x' } }),
    true,
  );
  assert.equal(
    beforeSend({ type: 'error', error: { message: 'see csp_violation: x' } }),
    true,
  );
  assert.equal(beforeSend({ type: 'error', error: {} }), true);
  assert.equal(beforeSend({ type: 'error' }), true);
  assert.equal(beforeSend({ type: 'view' }), true);
  assert.equal(
    beforeSend({ type: 'resource', error: { message: 'csp_violation: x' } }),
    true,
  );
});
