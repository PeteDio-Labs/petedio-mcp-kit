import { describe, expect, test } from 'bun:test';
import { redact, redactDeep } from './redact.js';

const v = 'abcd1234efgh5678';

describe('a camelCase name that ends in a credential word', () => {
  test.each([`{"accessToken":"${v}"}`, `clientSecret=${v}`, `webuiPassword: ${v}`, `authToken='${v}'`])('%s is redacted in text', (text) => {
    expect(redact(text).text).not.toContain(v);
  });

  test('is redacted as an object key', () => {
    const out = redactDeep({ accessToken: v, authToken: v, clientSecret: v, plexToken: v });
    expect(JSON.stringify(out.value)).not.toContain(v);
    expect(out.changed).toBe(true);
  });

  test('a name that only contains the word stays readable', () => {
    for (const text of ['tokenCount=12345678', 'maxTokens: 40960000', 'secretsFound: none-here', 'passwordPolicy=disabled']) {
      expect(redact(text).text).toBe(text);
    }
    expect(redactDeep({ tokenizer: 'qwen-tokenizer' }).changed).toBe(false);
  });
});
