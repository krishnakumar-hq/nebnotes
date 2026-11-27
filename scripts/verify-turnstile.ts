import assert from 'node:assert/strict';
import { verifyTurnstileToken } from '../web/lib/turnstileServer';

async function runTests() {
  console.log('Running Turnstile server verification unit & failure tests...');

  // 1. Missing secret key must fail closed with 503 (never bypass)
  {
    const res = await verifyTurnstileToken({
      token: 'some-token',
      action: 'login',
      secretKey: '',
      nodeEnv: 'development',
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 503);
  }

  // 2. Placeholder secret key must fail closed with 503
  {
    const res = await verifyTurnstileToken({
      token: 'some-token',
      action: 'register',
      secretKey: 'your_turnstile_secret_key_here',
      nodeEnv: 'production',
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 503);
  }

  // 3. Missing / empty / oversized token -> 400
  {
    const resMissing = await verifyTurnstileToken({
      token: '',
      action: 'login',
      secretKey: 'real-secret',
    });
    assert.equal(resMissing.success, false);
    assert.equal(resMissing.status, 400);

    const resNull = await verifyTurnstileToken({
      token: null,
      action: 'login',
      secretKey: 'real-secret',
    });
    assert.equal(resNull.success, false);
    assert.equal(resNull.status, 400);

    const resTooLong = await verifyTurnstileToken({
      token: 'a'.repeat(2049),
      action: 'login',
      secretKey: 'real-secret',
    });
    assert.equal(resTooLong.success, false);
    assert.equal(resTooLong.status, 400);
  }

  // 4. Invalid or missing action -> 400
  {
    const resInvalidAction = await verifyTurnstileToken({
      token: 'valid-token',
      action: 'admin-bypass',
      secretKey: 'real-secret',
    });
    assert.equal(resInvalidAction.success, false);
    assert.equal(resInvalidAction.status, 400);

    const resMissingAction = await verifyTurnstileToken({
      token: 'valid-token',
      secretKey: 'real-secret',
    });
    assert.equal(resMissingAction.success, false);
    assert.equal(resMissingAction.status, 400);
  }

  // 5. Valid production verification (nebnotes.pages.dev + matching action)
  {
    let sentBody = '';
    const mockFetch: typeof fetch = async (_url, init) => {
      const fd = init?.body as FormData;
      sentBody = `${fd.get('secret')}|${fd.get('response')}|${fd.get('remoteip')}`;
      return new Response(
        JSON.stringify({
          success: true,
          hostname: 'nebnotes.pages.dev',
          action: 'login',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    };
    const res = await verifyTurnstileToken({
      token: 'prod-token-123',
      action: 'login',
      clientIp: '203.0.113.5, 10.0.0.1',
      requestHost: 'nebnotes.pages.dev',
      secretKey: 'prod-secret-xyz',
      nodeEnv: 'production',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, true);
    assert.equal(res.status, 200);
    assert.equal(sentBody, 'prod-secret-xyz|prod-token-123|203.0.113.5');
  }

  // 6. Valid preview deployment verification (<hash>.nebnotes.pages.dev matching requestHost)
  {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'abc123.nebnotes.pages.dev',
          action: 'register',
        }),
        { status: 200 }
      );
    const res = await verifyTurnstileToken({
      token: 'preview-token',
      action: 'register',
      requestHost: 'abc123.nebnotes.pages.dev',
      secretKey: 'prod-secret',
      nodeEnv: 'production',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, true);
    assert.equal(res.status, 200);
  }

  // 7. Wrong hostname -> 403
  {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'attacker-site.example',
          action: 'login',
        }),
        { status: 200 }
      );
    const res = await verifyTurnstileToken({
      token: 'token-wrong-host',
      action: 'login',
      requestHost: 'nebnotes.pages.dev',
      secretKey: 'prod-secret',
      nodeEnv: 'production',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 403);
    assert.match(res.error || '', /hostname/i);
  }

  // 8. Incorrect action (e.g. token generated for register replayed on login) -> 403
  {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'nebnotes.pages.dev',
          action: 'register',
        }),
        { status: 200 }
      );
    const res = await verifyTurnstileToken({
      token: 'token-wrong-action',
      action: 'login',
      requestHost: 'nebnotes.pages.dev',
      secretKey: 'prod-secret',
      nodeEnv: 'production',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 403);
    assert.match(res.error || '', /action/i);
  }

  // 9. Expired or reused token -> 403
  {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          success: false,
          'error-codes': ['timeout-or-duplicate'],
        }),
        { status: 200 }
      );
    const res = await verifyTurnstileToken({
      token: 'reused-token',
      action: 'login',
      requestHost: 'nebnotes.pages.dev',
      secretKey: 'prod-secret',
      nodeEnv: 'production',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 403);
    assert.deepEqual(res.errorCodes, ['timeout-or-duplicate']);
    assert.match(res.error || '', /expired|already used/i);
  }

  // 10. Cloudflare Siteverify HTTP 500 -> 502
  {
    const mockFetch: typeof fetch = async () =>
      new Response('Bad Gateway', { status: 500 });
    const res = await verifyTurnstileToken({
      token: 'token',
      action: 'login',
      secretKey: 'prod-secret',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 502);
  }

  // 11. Cloudflare Siteverify malformed JSON -> 502
  {
    const mockFetch: typeof fetch = async () =>
      new Response('not-json', { status: 200 });
    const res = await verifyTurnstileToken({
      token: 'token',
      action: 'login',
      secretKey: 'prod-secret',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 502);
  }

  // 12. Cloudflare Siteverify timeout (AbortError) -> 504
  {
    const mockFetch: typeof fetch = async () => {
      const err = new Error('The operation was aborted');
      err.name = 'AbortError';
      throw err;
    };
    const res = await verifyTurnstileToken({
      token: 'token',
      action: 'login',
      secretKey: 'prod-secret',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 504);
  }

  // 13. Testing key rejected when requestHost is nebnotes.pages.dev
  {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'example.com',
          metadata: { result_with_testing_key: true },
        }),
        { status: 200 }
      );
    const res = await verifyTurnstileToken({
      token: 'XXXX.DUMMY.TOKEN.XXXX',
      action: 'login',
      requestHost: 'nebnotes.pages.dev',
      secretKey: '1x0000000000000000000000000000000AA',
      nodeEnv: 'production',
      fetchImpl: mockFetch,
    });
    assert.equal(res.success, false);
    assert.equal(res.status, 403);
  }

  // 14. Real Cloudflare Siteverify API calls using official Cloudflare test keys (isolated test)
  {
    const passRes = await verifyTurnstileToken({
      token: 'XXXX.DUMMY.TOKEN.XXXX',
      action: 'login',
      requestHost: 'localhost:3000',
      secretKey: '1x0000000000000000000000000000000AA',
      nodeEnv: 'test',
    });
    assert.equal(passRes.success, true);
    assert.equal(passRes.status, 200);

    const failRes = await verifyTurnstileToken({
      token: 'XXXX.DUMMY.TOKEN.XXXX',
      action: 'login',
      requestHost: 'localhost:3000',
      secretKey: '2x0000000000000000000000000000000AA',
      nodeEnv: 'test',
    });
    assert.equal(failRes.success, false);
    assert.equal(failRes.status, 403);

    const spentRes = await verifyTurnstileToken({
      token: 'XXXX.DUMMY.TOKEN.XXXX',
      action: 'register',
      requestHost: 'localhost:3000',
      secretKey: '3x0000000000000000000000000000000AA',
      nodeEnv: 'test',
    });
    assert.equal(spentRes.success, false);
    assert.equal(spentRes.status, 403);
    assert.ok(spentRes.errorCodes?.includes('timeout-or-duplicate'));
  }

  console.log('ALL 14 Turnstile server verification tests PASSED.');
}

runTests().catch((err) => {
  console.error('Turnstile verification test failed:', err);
  process.exit(1);
});
