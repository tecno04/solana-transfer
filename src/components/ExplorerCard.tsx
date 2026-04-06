import { useState } from "react";
import { useConnection } from "@solana/wallet-adapter-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { EXPLORER_BASE_URL, SOLANA_NETWORK } from "@/lib/constants";
import Swal from "sweetalert2";

interface TxDetail {
  slot: number;
  blockTime: number | null;
  fee: number;
  status: string;
}

function formatBlockTime(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  return `${day}/${month}/${year} - ${hours}:${minutes}:${seconds}`;
}

export function ExplorerCard() {
  const { connection } = useConnection();
  const [txHash, setTxHash] = useState("");
  const [txDetail, setTxDetail] = useState<TxDetail | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLookup = async () => {
    if (!txHash.trim()) return;

    setLoading(true);
    setTxDetail(null);

    try {
      const tx = await connection.getTransaction(txHash.trim(), {
        maxSupportedTransactionVersion: 0,
      });

      if (!tx) {
        Swal.fire({
          icon: "warning",
          title: "Transacción no encontrada",
          text: "Verifica que el hash sea correcto o intenta más tarde",
          background: "#1a1a2e",
          color: "#fff",
          confirmButtonColor: "#7c3aed",
        });
        return;
      }

      setTxDetail({
        slot: tx.slot,
        blockTime: tx.blockTime ?? null,
        fee: tx.meta?.fee ?? 0,
        status: tx.meta?.err ? "Error" : "Confirmada",
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al consultar la transacción";
      Swal.fire({
        icon: "error",
        title: "Error",
        text: message,
        background: "#1a1a2e",
        color: "#fff",
        confirmButtonColor: "#7c3aed",
      });
    } finally {
      setLoading(false);
    }
  };

  const openInExplorer = () => {
    if (!txHash.trim()) return;
    window.open(
      `${EXPLORER_BASE_URL}/tx/${txHash.trim()}?cluster=${SOLANA_NETWORK}`,
      "_blank"
    );
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-xl font-bold bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
          Explorar Transacción
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="txHash">TX Hash</Label>
            <Input
              id="txHash"
              placeholder="Ingresa el hash de la transacción"
              value={txHash}
              onChange={(e) => setTxHash(e.target.value)}
              className="font-mono text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleLookup}
              disabled={!txHash.trim() || loading}
              className="flex-1 bg-linear-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Consultando..." : "Consultar"}
            </Button>
            <Button
              onClick={openInExplorer}
              disabled={!txHash.trim()}
              variant="outline"
              className="flex-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Ver en Explorer
            </Button>
          </div>

          {txDetail && (
            <div className="mt-2 p-4 rounded-lg bg-muted border border-border space-y-2">
              <h4 className="font-semibold text-sm text-foreground mb-3">
                Detalles de la Transacción
              </h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Estado:</span>
                <span
                  className={
                    txDetail.status === "Confirmada"
                      ? "text-green-500 font-medium"
                      : "text-destructive font-medium"
                  }
                >
                  {txDetail.status}
                </span>

                <span className="text-muted-foreground">Slot:</span>
                <span className="font-mono">{txDetail.slot}</span>

                <span className="text-muted-foreground">Fee:</span>
                <span className="font-mono">
                  {(txDetail.fee / 1e9).toFixed(6)} SOL
                </span>

                {txDetail.blockTime && (
                  <>
                    <span className="text-muted-foreground">Fecha:</span>
                    <span>{formatBlockTime(txDetail.blockTime)}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
