import { describe, it, mock } from 'node:test';
import assert from 'node:assert';
import { IdObfuscatorService } from '../services/IdObfuscatorService';
import { ISequenceRepository } from '../interfaces/ISequenceRepository';
import { IIdEncoder } from '../interfaces/IIdEncoder';

describe('IdObfuscatorService', () => {
  // Simple Mock Implementation
  class MockRepository implements ISequenceRepository {
    async getNextId(): Promise<number> {
      return 1000;
    }
  }

  class MockEncoder implements IIdEncoder {
    encode(id: number): string {
      return `MOCKED_${id}`;
    }
  }

  it('should coordinate repository and encoder to produce an obfuscated ID', async () => {
    const repo = new MockRepository();
    const encoder = new MockEncoder();
    const service = new IdObfuscatorService(repo, encoder);
    
    const result = await service.generateObfuscatedId();
    
    assert.strictEqual(result, 'MOCKED_1000');
  });
});
