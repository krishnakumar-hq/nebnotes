/**
 * Expo SDK 51's supported WebSQL-compatible SQLite surface is exported from
 * expo-sqlite/legacy. Its async transaction API commits on success and rolls
 * back automatically when the awaited callback rejects.
 */

import type { LearningSqlDatabase } from './learningRepository';

type SqlRowList = {
  length: number;
  item(index: number): Record<string, unknown>;
};

type SqlResultSet = {
  rows: SqlRowList;
  rowsAffected: number;
  insertId?: number;
};

interface LegacySqlTransaction {
  executeSqlAsync(sql: string, params?: unknown[]): Promise<SqlResultSet>;
}

interface LegacySqlDatabase {
  transactionAsync<T>(
    task: (transaction: LegacySqlTransaction) => Promise<T>,
    readOnly?: boolean,
  ): Promise<T>;
}


export class ExpoLegacySqliteDatabase implements LearningSqlDatabase {
  private readonly database: LegacySqlDatabase;
  private readonly transaction?: LegacySqlTransaction;

  constructor(database: LegacySqlDatabase, transaction?: LegacySqlTransaction) {
    this.database = database;
    this.transaction = transaction;
  }

  private async execute<T>(
    sql: string,
    params: unknown[],
    map: (result: SqlResultSet) => T,
    readOnly = false,
  ): Promise<T> {
    if (this.transaction) {
      const result = await this.transaction.executeSqlAsync(sql, params);
      return map(result);
    }

    return this.database.transactionAsync(async (transaction) => {
      const result = await transaction.executeSqlAsync(sql, params);
      return map(result);
    }, readOnly);
  }

  async execAsync(source: string): Promise<void> {
    // Project-owned migration statements contain no semicolons inside literals.
    // Run them sequentially in the current transaction so schema version and
    // schema objects commit or roll back together.
    const statements = source
      .split(';')
      .map((statement) => statement.trim())
      .filter(Boolean);
    for (const statement of statements) {
      await this.runAsync(statement);
    }
  }

  async runAsync(sql: string, ...params: unknown[]): Promise<{ changes: number }> {
    return this.execute(sql, params, (result) => ({
      changes: Number(result.rowsAffected || 0),
    }));
  }

  async getAllAsync<T>(sql: string, ...params: unknown[]): Promise<T[]> {
    return this.execute(
      sql,
      params,
      (result) => {
        const rows: T[] = [];
        for (let index = 0; index < result.rows.length; index += 1) {
          rows.push(result.rows.item(index) as T);
        }
        return rows;
      },
      true,
    );
  }

  async getFirstAsync<T>(sql: string, ...params: unknown[]): Promise<T | null> {
    return this.execute(
      sql,
      params,
      (result) => (result.rows[0] as T | undefined) ?? null,
      true,
    );
  }

  async withTransactionAsync(
    task: (transaction: LearningSqlDatabase) => Promise<void>,
  ): Promise<void> {
    if (this.transaction) {
      await task(this);
      return;
    }

    await this.database.transactionAsync(async (transaction) => {
      const scopedDatabase = new ExpoLegacySqliteDatabase(this.database, transaction);
      await task(scopedDatabase);
    });
  }
}
