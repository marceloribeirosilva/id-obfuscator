import { ISequenceRepository } from '../interfaces/ISequenceRepository';
import { IDatabaseProvider } from '../interfaces/IDatabaseProvider';

export class MySqlSequenceRepository implements ISequenceRepository {
  private db: IDatabaseProvider;

  constructor(db: IDatabaseProvider) {
    this.db = db;
  }

  async getNextId(): Promise<number> {
    const result = await this.db.query('INSERT INTO id_sequences VALUES ()');
    return result.insertId;
  }
}
