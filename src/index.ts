import { MySqlSequenceRepository } from './repositories/MySqlSequenceRepository';
import { IdObfuscatorService } from './services/IdObfuscatorService';
import { DatabaseProvider } from './providers/DatabaseProvider';
import { EncoderProvider } from './providers/EncoderProvider';

async function main() {
  console.log("Starting Id Obfuscator Service...");

  const db = DatabaseProvider.getInstance();
  const repository = new MySqlSequenceRepository(db);
  const encoder = new EncoderProvider();
  const service = new IdObfuscatorService(repository, encoder);

  try {
    const obfuscatedId = await service.generateObfuscatedId();
    console.log(`Generated Obfuscated ID: ${obfuscatedId}`);
  } catch (error) {
    console.error('Error generating ID:', error);
  } finally {
    await db.close();
  }
}

main();
