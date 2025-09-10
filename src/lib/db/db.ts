import { dbSchema, type StoreList } from "./schema";

type SchemaType = typeof dbSchema;

export class DB {

    private dbName: string;
    private version: number;
    private db: IDBDatabase | null = null;
    private schema: typeof dbSchema;

    constructor(dbName: string, version: number, schema: SchemaType) {
        this.dbName = dbName;
        this.version = version;
        this.schema = schema;
    }

    public async open(): Promise<IDBDatabase> {
        return new Promise((resolve, reject) => {

            const request = indexedDB.open(this.dbName, this.version);

            request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
                const db = (event.target as IDBOpenDBRequest).result;
                for (const key in this.schema) {
                    const storeConfig = this.schema[key as keyof SchemaType];
                    if (!db.objectStoreNames.contains(key)) {
                        const objectStore = db.createObjectStore(key, {
                            keyPath: storeConfig.keyPath,
                            autoIncrement: storeConfig.autoIncrement,
                        });

                        if (storeConfig.indexes.length > 0) {
                            storeConfig.indexes.forEach(index => {
                                objectStore.createIndex(index.name, index.keyPath, index.options);
                            });
                        }
                    }
                }
            };

            request.onsuccess = (event: Event) => {
                this.db = (event.target as IDBOpenDBRequest).result;
                resolve(this.db);
            };

            request.onerror = (event: Event) => {
                reject(new Error(`IndexedDB error: ${(event.target as IDBOpenDBRequest).error}`));
            };
        });
    }

    public close(): void {
        if (this.db) {
            this.db.close();
            this.db = null;
        }
    }

    public isOpen(): boolean {
        return this.db !== null
    }

    public async put<T>(storeName: StoreList, value: T, key?: IDBValidKey): Promise<IDBValidKey> {

        const storeConfig = this.schema[storeName];
        if (!storeConfig) throw new Error(`Store "${String(storeName)}" not found in schema.`);

        try {
            storeConfig.schema.parse(value);
        } catch (error) {
            console.error(`Validation failed for store "${String(storeName)}":`, error);
            throw error;
        }

        return this.withTransaction(storeName, 'readwrite', (store) => {
            return key ? store.put(value, key) : store.put(value);
        });
    }

    public async get<T>(storeName: StoreList, key: IDBValidKey): Promise<T | undefined> {

        const storeConfig = this.schema[storeName];
        if (!storeConfig) throw new Error(`Store "${String(storeName)}" not found in schema.`);

        return this.withTransaction(storeName, 'readonly', (store) => {
            return store.get(key);
        });
    }

    public async getByIndex<T>(storeName: StoreList, indexName: string, key: IDBValidKey): Promise<T | undefined> {
        const storeConfig = this.schema[storeName];

        if (!storeConfig) throw new Error(`Store "${String(storeName)}" not found in schema.`);

        return this.withTransaction(storeName, 'readonly', (store) => {
            const index = store.index(indexName);
            return index.get(key);
        });
    }

    public async getAll<T>(storeName: StoreList): Promise<T[]> {

        const storeConfig = this.schema[storeName];
        if (!storeConfig) throw new Error(`Store "${String(storeName)}" not found in schema.`);

        return this.withTransaction(storeName, 'readonly', (store) => {
            return store.getAll();
        });
    }

    public async delete(storeName: StoreList, key: IDBValidKey): Promise<void> {

        const storeConfig = this.schema[storeName];
        if (!storeConfig) throw new Error(`Store "${String(storeName)}" not found in schema.`);

        return this.withTransaction(storeName, 'readwrite', (store) => {
            return store.delete(key);
        });
    }

    public async clearStore(storeName: StoreList): Promise<void> {

        const storeConfig = this.schema[storeName];
        if (!storeConfig) throw new Error(`Store "${String(storeName)}" not found in schema.`);

        return this.withTransaction(storeName, 'readwrite', (store) => {
            return store.clear();
        });
    }

    private async withTransaction<T>(
        storeName: StoreList,
        mode: IDBTransactionMode,
        callback: (store: IDBObjectStore) => IDBRequest,
    ): Promise<T> {
        return new Promise((resolve, reject) => {

            if (!this.db) return reject(new Error('Database is not open. Call .open() first.'));

            const transaction = this.db.transaction(storeName, mode);
            const store = transaction.objectStore(storeName);
            const request = callback(store);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
            transaction.onabort = () => reject(new Error('Transaction aborted.'));

        });
    }
}

const instance = new DB('LibraryAppDB', 1, dbSchema);

export const openDbConnection = async () => {
    try {

        if (instance.isOpen()) {
            return instance
        } else {
            await instance.open();
            return instance
        }

    } catch (error) {
        console.error('Failed to open database on module load:', error);
        throw new Error("failed to connect to db")
    }
};
