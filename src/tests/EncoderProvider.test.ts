import { describe, it } from 'node:test';
import assert from 'node:assert';
import { EncoderProvider } from '../providers/EncoderProvider';

describe('EncoderProvider', () => {
  it('should encode a number to a string', () => {
    const provider = new EncoderProvider();
    const result = provider.encode(100);
    
    assert.strictEqual(typeof result, 'string');
    assert.ok(result.length >= 4, 'Encoded string should be at least 4 chars long');
  });

  it('should generate different outputs for different inputs', () => {
    const provider = new EncoderProvider();
    const result1 = provider.encode(1);
    const result2 = provider.encode(2);
    
    assert.notStrictEqual(result1, result2);
  });
  
  it('should produce deterministic output for same input', () => {
     const provider = new EncoderProvider();
     const result1 = provider.encode(12345);
     const result2 = provider.encode(12345);
     
     assert.strictEqual(result1, result2);
  });

  it('should not generate profanity (blocklist check)', () => {
    const provider = new EncoderProvider();
    const badWords = ['fuck', 'shit', 'cunt'];
    for (let i = 0; i < 10000; i++) {
        const result = provider.encode(i);
        const lower = result.toLowerCase();
        const hasBadWord = badWords.some(word => lower.includes(word));
        assert.strictEqual(hasBadWord, false, `ID ${i} generated blocklisted content: ${result}`);
    }
  });
});
