import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useWalletStore } from "@/store/useWalletStore";
import { useBalance } from "@/hooks/useBalance";
import { useTransfer } from "@/hooks/useTransfer";
import { isValidSolanaAddress } from "@/lib/solana";
import Swal from "sweetalert2";

export function TransferCard() {
  const { address } = useWalletStore();
  const { data: balance } = useBalance();
  const transfer = useTransfer();

  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");

  const amountNumber = parseFloat(amount) || 0;
  const insufficientFunds = amountNumber > (balance ?? 0);
  const invalidDestination = destination.length > 0 && !isValidSolanaAddress(destination);
  const canSend =
    destination.length > 0 &&
    isValidSolanaAddress(destination) &&
    amountNumber > 0 &&
    !insufficientFunds &&
    !transfer.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;

    const result = await transfer.mutateAsync({ destination, amount: amountNumber });

    Swal.fire({
      icon: "success",
      title: "Transferencia exitosa",
      html: `<p class="text-sm">TX Hash:</p><p class="text-xs font-mono break-all">${result}</p>`,
      background: "#1a1a2e",
      color: "#fff",
      confirmButtonColor: "#7c3aed",
    });

    setDestination("");
    setAmount("");
  };

  const copyLastTx = async () => {
    if (transfer.data) {
      await navigator.clipboard.writeText(transfer.data);
      Swal.fire({
        icon: "success",
        title: "Copiado",
        text: "TX hash copiado al portapapeles",
        timer: 1500,
        showConfirmButton: false,
        background: "#1a1a2e",
        color: "#fff",
      });
    }
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-xl font-bold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Enviar SOL
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="sender">Wallet Origen</Label>
            <Input
              id="sender"
              value={address ?? ""}
              readOnly
              className="font-mono text-sm bg-muted"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="destination">Wallet Destino</Label>
            <Input
              id="destination"
              placeholder="Ingresa la dirección de destino"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="font-mono text-sm"
            />
            {invalidDestination && (
              <p className="text-sm text-destructive">
                Dirección de Solana inválida
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="amount">Monto (SOL)</Label>
            <Input
              id="amount"
              type="number"
              step="0.0001"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            {insufficientFunds && (
              <Alert variant="destructive">
                <AlertDescription>
                  Fondos insuficientes. Tu saldo es {balance?.toFixed(4)} SOL
                </AlertDescription>
              </Alert>
            )}
          </div>

          <Button
            type="submit"
            disabled={!canSend}
            className="w-full bg-linear-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {transfer.isPending ? "Enviando..." : "Enviar SOL"}
          </Button>
        </form>

        {transfer.isSuccess && transfer.data && (
          <div className="mt-4 p-3 rounded-lg bg-muted border border-border">
            <p className="text-sm text-muted-foreground mb-1">
              Última transacción:
            </p>
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs break-all flex-1">
                {transfer.data}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={copyLastTx}
                className="shrink-0 cursor-pointer"
              >
                Copiar
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
