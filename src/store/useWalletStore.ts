import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WalletState {
  address: string | null;
  isAuthorized: boolean;
  error: string | null;
  txHistory: string[];
  lastTxHash: string | null;
  setAddress: (address: string | null) => void;
  setIsAuthorized: (authorized: boolean) => void;
  setError: (error: string | null) => void;
  addTxHash: (hash: string) => void;
  setLastTxHash: (hash: string | null) => void;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set) => ({
      address: null,
      isAuthorized: false,
      error: null,
      txHistory: [],
      lastTxHash: null,
      setAddress: (address) => set({ address }),
      setIsAuthorized: (authorized) => set({ isAuthorized: authorized }),
      setError: (error) => set({ error }),
      addTxHash: (hash) =>
        set((state) => ({ txHistory: [hash, ...state.txHistory] })),
      setLastTxHash: (hash) => set({ lastTxHash: hash }),
    }),
    {
      name: "wallet-storage",
      partialize: (state) => ({
        address: state.address,
        isAuthorized: state.isAuthorized,
        txHistory: state.txHistory,
      }),
    }
  )
);
