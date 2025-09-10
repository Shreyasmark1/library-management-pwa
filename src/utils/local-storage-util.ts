export const LocalStorageKeys = {
    LICENSE: 'LICENSE',
} as const

type StorageKey = keyof typeof LocalStorageKeys;

export const LocalStorageUtil = {
    setItem: (key: StorageKey, value: string) => {
        try {
            return localStorage.setItem(key, value);
        } catch (error) {
            console.log(error)
        }
    },

    getItem: (key: StorageKey) => {
        try {
            return localStorage.getItem(key)
        } catch (error) {
            console.log(error)
            return null
        }
    },

    removeItem: (key: StorageKey) => localStorage.removeItem(key),
    clear: () => localStorage.clear()
}