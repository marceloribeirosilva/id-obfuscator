import Sqids from 'sqids';
import { IIdEncoder } from '../interfaces/IIdEncoder';

export class EncoderProvider implements IIdEncoder {
  private encoder: Sqids; 
  private readonly defaultAlphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

  constructor() {
    const secret = process.env.OBFUSCATION_SECRET || 'default-secret-key';
    const shuffledAlphabet = this.shuffleAlphabet(this.defaultAlphabet, secret);
    
    this.encoder = new Sqids({
      alphabet: shuffledAlphabet,
      minLength: 4
    });
  }

  public encode(id: number): string {
    return this.encoder.encode([id]);
  }

  /**
   * Fisher-Yates shuffle algorithm with a string seed for deterministic shuffling.
   */
  private shuffleAlphabet(alphabet: string, seed: string): string {
    const chars = alphabet.split('');
    let seedNum = 0;
    
    // Convert seed string to a simple numeric hash summation
    for (let i = 0; i < seed.length; i++) {
        seedNum += seed.charCodeAt(i);
    }
  
    // Simple seeded random number generator function
    let state = seedNum;
    const nextRandom = () => {
        state = (state * 1664525 + 1013904223) % 4294967296;
        return state / 4294967296;
    };
  
    // Fisher-Yates Shuffle
    for (let i = chars.length - 1; i > 0; i--) {
        const j = Math.floor(nextRandom() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
  
    return chars.join('');
  }
}
