import * as SQLite from 'expo-sqlite/legacy';
import { MOBILE_SYNC_MIGRATIONS } from './mobileSyncSchemaDefinition';

type SqlResult = { rows: Record<string, unknown>[]; rowsAffected: number };
type SqlTransaction = { executeSqlAsync(sql: string, params?: unknown[]): Promise<SqlResult> };
type SqlDatabase = {
  transactionAsync<T>(task: (transaction: SqlTransaction) => Promise<T>, readOnly?: boolean): Promise<T>;
};

export async function initializeMobileSyncSchema() {
  const database = SQLite.openDatabase('nebnotes-learning.db') as unknown as SqlDatabase;
  await database.transactionAsync(async (transaction) => {
    await transaction.executeSqlAsync(
      'CREATE TABLE IF NOT EXISTS learning_sync_meta (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL)'
    );
    for (const migration of MOBILE_SYNC_MIGRATIONS) {
      const current = await transaction.executeSqlAsync(
        "SELECT value FROM learning_sync_meta WHERE key = 'schema_version'"
      );
      const version = Number(current.rows[0]?.value || 0);
      if (version >= migration.version) continue;
      for (const statement of migration.statements) {
        await transaction.executeSqlAsync(statement);
      }
      await transaction.executeSqlAsync(
        "INSERT INTO learning_sync_meta(key, value) VALUES ('schema_version', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        [String(migration.version)]
      );
    }
    await transaction.executeSqlAsync(
      "INSERT OR IGNORE INTO learning_sync_meta(key, value) VALUES ('suppress_outbox', '0')"
    );
  });
}
