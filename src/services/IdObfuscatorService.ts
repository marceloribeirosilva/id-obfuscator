import { ISequenceRepository } from '../interfaces/ISequenceRepository';
import { IIdEncoder } from '../interfaces/IIdEncoder';

export class IdObfuscatorService {
  private repository: ISequenceRepository;
  private encoder: IIdEncoder;

  constructor(repository: ISequenceRepository, encoder: IIdEncoder) {
    this.repository = repository;
    this.encoder = encoder;
  }

  public async generateObfuscatedId(): Promise<string> {
    const id = await this.repository.getNextId();
    return this.encoder.encode(id);
  }
}
