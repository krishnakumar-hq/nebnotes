export function adminStorageDiagnostic(error: unknown, area: string): { code: string; error: string } {
  const message = error instanceof Error ? error.message : '';
  const table = message.match(/no such table:\s*([A-Za-z_][A-Za-z0-9_]*)/i)?.[1];
  const column = message.match(/(?:no such column:|has no column named)\s*([A-Za-z_][A-Za-z0-9_]*)/i)?.[1];
  if (table) return { code: 'STORAGE_TABLE_MISSING', error: area + ' storage is missing table ' + table + '. Verify the database binding and migration history.' };
  if (column) return { code: 'STORAGE_COLUMN_MISSING', error: area + ' storage is missing column ' + column + '. Verify the schema and database binding.' };
  if (/permission|unauthorized|forbidden|not authorized/i.test(message)) return { code: 'STORAGE_PERMISSION', error: area + ' storage access was denied.' };
  if (/timeout|network|fetch failed|connection/i.test(message)) return { code: 'STORAGE_CONNECTION', error: area + ' storage could not be reached.' };
  return { code: 'STORAGE_QUERY_FAILED', error: area + ' storage query failed. Check the configured database and server diagnostics.' };
}
