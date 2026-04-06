import { useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletStore } from "@/store/useWalletStore";

export function useWalletSync() {
  const { publicKey, connected } = useWallet();
  const { setAddress, setIsAuthorized } = useWalletStore();

  useEffect(() => {
    if (connected && publicKey) {
      setAddress(publicKey.toBase58());
      setIsAuthorized(true);
    } else {
      setAddress(null);
      setIsAuthorized(false);
    }
  }, [publicKey, connected, setAddress, setIsAuthorized]);
}
