import test from 'node:test';
import assert from 'node:assert/strict';
import { decryptRequest } from '../src/gateway/middlewares/decryptRequest.js';
import { encrypt } from '../src/crypto/aesGcm.js';
import { MASTER_KEY } from '../src/config/env.js';

function createHarness(body) {
  const req = { body };
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    }
  };
  let nextCalled = false;
  const next = () => {
    nextCalled = true;
  };

  return { req, res, next, get nextCalled() { return nextCalled; } };
}

test('accepts plain appId body and passes it through', () => {
  const { req, res, next } = createHarness({ appId: 1314630 });

  decryptRequest(req, res, next);

  assert.equal(res.statusCode, 200);
  assert.equal(req.decryptedBody.appId, 1314630);
  assert.equal(res.body, null);
});

test('decrypts encrypted request bodies', () => {
  const encrypted = encrypt({ appId: 1314630 }, MASTER_KEY);
  const { req, res, next } = createHarness(encrypted);

  decryptRequest(req, res, next);

  assert.equal(res.statusCode, 200);
  assert.deepEqual(req.decryptedBody, { appId: 1314630 });
});
