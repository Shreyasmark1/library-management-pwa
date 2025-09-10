import { z } from 'zod';

export const userSchema = z.object({
    useId: z.number().int().positive(),
    username: z.string().nonempty(),
    passwordHash: z.string().nonempty()
});

export const bookSchema = z.object({
    bookId: z.number().int().positive(),
    bookName: z.string().nonempty()
})

export const dbSchema = {
    users: {
        keyPath: 'userId',
        autoIncrement: true,
        schema: userSchema,
        indexes: [
            { name: 'username', keyPath: 'username', options: { unique: true } },
        ]
    },

    books: {
        keyPath: 'bookId',
        autoIncrement: true,
        schema: bookSchema,
        indexes: []
    }
};

export type User = z.infer<typeof userSchema>;
export type Book = z.infer<typeof bookSchema>;

export type IDBTransactionMode = "readonly" | "readwrite" | "versionchange";
export type StoreList = keyof typeof dbSchema;

export type ObjectStoreConfig = {
    name: string;
    keyPath: string;
    autoIncrement?: boolean;
    schema: z.ZodType
};
