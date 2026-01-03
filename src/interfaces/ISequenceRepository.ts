export interface ISequenceRepository {
  getNextId(): Promise<number>;
}
