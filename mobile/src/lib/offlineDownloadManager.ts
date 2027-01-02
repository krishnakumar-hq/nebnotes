import * as SQLite from 'expo-sqlite/legacy';
import * as FileSystem from 'expo-file-system';
import * as IntentLauncher from 'expo-intent-launcher';
import { Platform } from 'react-native';
import { ExpoLegacySqliteDatabase } from './expoSqliteDatabase';
import { OfflineLibraryRepository } from './offlineLibraryRepository';
import { OfflineDownloadCore } from './offlineDownloadCore';
import type {
  OfflineDownloadRecord,
  OfflineResource,
} from './offlineLibraryTypes';
import type { LearningSqlDatabase } from './learningRepository';

let corePromise: Promise<OfflineDownloadCore> | null = null;

async function getCore(): Promise<OfflineDownloadCore> {
  if (!corePromise) {
    corePromise = Promise.resolve(SQLite.openDatabase('nebnotes-offline-library.db'))
      .then((database) => {
        const adapter = new ExpoLegacySqliteDatabase(
          database as unknown as ConstructorParameters<typeof ExpoLegacySqliteDatabase>[0],
        ) as unknown as LearningSqlDatabase;
        const storage = new OfflineLibraryRepository(adapter);
        return new OfflineDownloadCore({
          storage,
          platform: Platform.OS === 'android' ? 'android' : Platform.OS === 'ios' ? 'ios' : Platform.OS === 'web' ? 'web' : 'other',
          fileSystem: {
            documentDirectory: FileSystem.documentDirectory,
            makeDirectoryAsync: FileSystem.makeDirectoryAsync,
            readDirectoryAsync: FileSystem.readDirectoryAsync,
            createDownloadResumable: (url, fileUri, options, callback) => {
              const task = FileSystem.createDownloadResumable(url, fileUri, options, callback);
              return {
                downloadAsync: async () => (await task.downloadAsync()) ?? null,
                cancelAsync: () => task.cancelAsync(),
              };
            },
            writeAsStringAsync: FileSystem.writeAsStringAsync,
            readAsStringAsync: FileSystem.readAsStringAsync,
            getInfoAsync: FileSystem.getInfoAsync,
            moveAsync: FileSystem.moveAsync,
            deleteAsync: FileSystem.deleteAsync,
          },
          openPdf: async (fileUri) => {
            const contentUri = await FileSystem.getContentUriAsync(fileUri);
            await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
              data: contentUri,
              type: 'application/pdf',
              flags: 1,
            });
          },
          maxConcurrency: 2,
        });
      })
      .catch((error) => {
        corePromise = null;
        throw error;
      });
  }
  return corePromise;
}

export const offlineDownloadManager = {
  async initialize(): Promise<void> {
    await (await getCore()).initialize();
  },
  async subscribe(listener: () => void): Promise<() => void> {
    return (await getCore()).subscribe(listener);
  },
  async getAll(): Promise<OfflineDownloadRecord[]> {
    return (await getCore()).getAll();
  },
  async getById(resourceId: string): Promise<OfflineDownloadRecord | null> {
    return (await getCore()).getById(resourceId);
  },
  async getStorageUsedBytes(): Promise<number> {
    return (await getCore()).getStorageUsedBytes();
  },
  async download(resource: OfflineResource): Promise<OfflineDownloadRecord> {
    return (await getCore()).download(resource);
  },
  async retry(resource: OfflineResource): Promise<OfflineDownloadRecord> {
    return (await getCore()).retry(resource);
  },
  async cancel(resourceId: string): Promise<void> {
    return (await getCore()).cancel(resourceId);
  },
  async open(resourceId: string): Promise<{ format: 'pdf' | 'markdown'; fileUri: string }> {
    return (await getCore()).open(resourceId);
  },
  async readMarkdown(resourceId: string): Promise<string> {
    return (await getCore()).readMarkdown(resourceId);
  },
  async remove(resourceId: string): Promise<void> {
    return (await getCore()).remove(resourceId);
  },
  async removeAll(): Promise<void> {
    return (await getCore()).removeAll();
  },
};
