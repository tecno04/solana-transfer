import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useWalletStore } from "@/store/useWalletStore";
import Swal from "sweetalert2";

export function TxHistoryModal() {
  const [open, setOpen] = useState(false);
  const { txHistory } = useWalletStore();

  const truncateHash = (hash: string) =>
    `${hash.slice(0, 8)}...${hash.slice(-8)}`;

  const copyToClipboard = async (hash: string) => {
    await navigator.clipboard.writeText(hash);
    Swal.fire({
      icon: "success",
      title: "Copiado",
      text: "TX hash copiado al portapapeles",
      timer: 1500,
      showConfirmButton: false,
      background: "#1a1a2e",
      color: "#fff",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer"
          />
        }
      >
        Historial TX ({txHistory.length})
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[70vh]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            Historial de Transacciones
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-4 overflow-y-auto max-h-[50vh]">
          {txHistory.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No hay transacciones registradas
            </p>
          ) : (
            txHistory.map((hash, index) => (
              <div
                key={`${hash}-${index}`}
                className="flex items-center justify-between gap-2 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <span className="font-mono text-sm text-foreground">
                  {truncateHash(hash)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(hash)}
                  className="cursor-pointer shrink-0"
                >
                  Copiar
                </Button>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
