import { AsyncLocalStorage } from 'async_hooks';

export interface TenancyStore {
    churchId: string;
    userId?: string;
}

const storage = new AsyncLocalStorage<TenancyStore>();

export const TenancyContext = {
    run: (store: TenancyStore, callback: () => void) => {
        return storage.run(store, callback);
    },
    getChurchId: (): string | undefined => {
        return storage.getStore()?.churchId;
    },
    getUserId: (): string | undefined => {
        return storage.getStore()?.userId;
    },
};
