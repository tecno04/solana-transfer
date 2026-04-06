import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  PublicKey,
  SystemProgram,
  Transaction,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";
import { useWalletStore } from "@/store/useWalletStore";
import Swal from "sweetalert2";

interface TransferParams {
  destination: string;
  amount: number;
}

export function useTransfer() {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();
  const { addTxHash, setLastTxHash } = useWalletStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ destination, amount }: TransferParams) => {
      if (!publicKey) throw new Error("Wallet no conectada");

      const destinationKey = new PublicKey(destination);
      const lamports = Math.round(amount * LAMPORTS_PER_SOL);

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: destinationKey,
          lamports,
        })
      );

      // Obtener el blockhash más reciente para validar la tx en la red
      const { blockhash, lastValidBlockHeight } =
        await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      // La wallet firma y envía la tx, devuelve el signature (tx hash)
      const signature = await sendTransaction(transaction, connection);

      // Esperar confirmación de la red antes de dar por exitosa la tx
      await connection.confirmTransaction(
        { signature, blockhash, lastValidBlockHeight },
        "confirmed"
      );

      return signature;
    },
    onSuccess: (signature) => {
      addTxHash(signature);
      setLastTxHash(signature);
      queryClient.invalidateQueries({ queryKey: ["balance"] });
    },
    onError: (error) => {
      const message =
        error instanceof Error
          ? error.message
          : "Error desconocido al realizar la transferencia";

      Swal.fire({
        icon: "error",
        title: "Error en la transferencia",
        text: message,
        background: "#1a1a2e",
        color: "#fff",
        confirmButtonColor: "#7c3aed",
      });
    },
  });
}
