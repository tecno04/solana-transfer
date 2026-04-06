import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import type { WalletName } from "@solana/wallet-adapter-base";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useWalletStore } from "@/store/useWalletStore";

const WALLET_LIST = [
  {
    name: "Phantom" as WalletName,
    icon: "https://mintcdn.com/phantom-e50e2e68/tU9g5MXFXgx4l6Em/resources/images/Phantom_SVG_Icon.svg?w=2500&fit=max&auto=format&n=tU9g5MXFXgx4l6Em&q=85&s=ddab78f4ad3f67c051731b194ca9e550",
  },
  {
    name: "Solflare" as WalletName,
    icon: "https://www.solflare.com/wp-content/uploads/2024/11/App-Icon.svg",
  },
  {
    name: "Backpack" as WalletName,
    icon: "https://backpack.app/favicon.ico",
  },
];

export function WalletModal() {
  const [open, setOpen] = useState(false);
  const { select, wallets, connect } = useWallet();
  const { error, setError } = useWalletStore();

  const handleConnect = async (walletName: WalletName) => {
    try {
      setError(null);
      select(walletName);
      await connect();
      setOpen(false);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar la wallet";
      setError(message);
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) setError(null);
  };

  const isInstalled = (name: WalletName) =>
    wallets.some(
      (w) => w.adapter.name === name && w.readyState === "Installed"
    );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="default"
            className="bg-linear-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-semibold px-6 py-2 rounded-lg cursor-pointer"
          />
        }
      >
        Conectar Wallet
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            Conectar Wallet
          </DialogTitle>
        </DialogHeader>

        {error && (
          <Alert variant="destructive" className="mt-2">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col gap-3 mt-4">
          {WALLET_LIST.map((wallet) => {
            const installed = isInstalled(wallet.name);
            return (
              <button
                key={wallet.name}
                onClick={() => handleConnect(wallet.name)}
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-accent transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!installed}
              >
                <img
                  src={wallet.icon}
                  alt={wallet.name}
                  className="w-10 h-10 rounded-lg"
                />
                <div className="flex flex-col items-start">
                  <span className="font-semibold text-foreground">
                    {wallet.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {installed ? "Detectada" : "No instalada"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
