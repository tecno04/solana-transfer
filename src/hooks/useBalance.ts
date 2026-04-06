import { useQuery } from "@tanstack/react-query";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { BALANCE_POLL_INTERVAL } from "@/lib/constants";

export function useBalance() {
  const { connection } = useConnection();
  const { publicKey } = useWallet();

  return useQuery({
    queryKey: ["balance", publicKey?.toBase58()],
    queryFn: async () => {
      if (!publicKey) return 0;
      const lamports = await connection.getBalance(publicKey);
      return lamports / 1e9;
    },
    enabled: !!publicKey,
    refetchInterval: BALANCE_POLL_INTERVAL,
  });
}
