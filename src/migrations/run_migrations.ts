import fs from 'fs';
import path from 'path';
import { DatabaseProvider } from '../providers/DatabaseProvider';

async function verifyTableExists(db: DatabaseProvider): Promise<boolean> {
  try {
    const result = await db.query("SHOW TABLES LIKE 'id_sequences'");
    return Array.isArray(result) && result.length > 0;
  } catch {
    return false;
  }
}

async function runMigrations() {
  console.log('Starting migration...');
  const db = DatabaseProvider.getInstance();

  try {
    // Check if we need to run connection test first to ensure DB is up
    await db.query('SELECT 1');

    const schemaPath = path.join(__dirname, '../../src/migrations/001_initial_schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf-8');

    // Split by semicolon if there are multiple statements, though here is just one.
    // For safety, we just execute the whole block if it's a single valid statement or use simple string.
    // Our provider execute query takes string.
    
    console.log('Executing schema creation...');
    await db.query(sql);
    console.log('Migration completed successfully.');

  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await db.close();
  }
}

runMigrations();
