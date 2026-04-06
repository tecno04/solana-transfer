import { useWallet } from "@solana/wallet-adapter-react";
import { useBalance } from "@/hooks/useBalance";
import { useWalletStore } from "@/store/useWalletStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TxHistoryModal } from "@/components/TxHistoryModal";
import { WalletModal } from "@/components/WalletModal";

export function Navbar() {
  const { disconnect, connected } = useWallet();
  const { address } = useWalletStore();
  const { data: balance, isLoading: balanceLoading } = useBalance();

  const truncatedAddress = address
    ? `${address.slice(0, 4)}...${address.slice(-4)}`
    : "";

  const handleDisconnect = async () => {
    await disconnect();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/80 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-bold text-lg bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            Transfer SOL
          </span>
          <Badge variant="secondary" className="text-xs">
            Devnet
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          {connected && address ? (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted">
                <span className="text-sm font-medium text-muted-foreground">
                  {balanceLoading ? "..." : `${balance?.toFixed(4) ?? "0"} SOL`}
                </span>
              </div>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <span className="px-3 py-1.5 rounded-lg bg-muted font-mono text-sm cursor-default" />
                  }
                >
                  {truncatedAddress}
                </TooltipTrigger>
                <TooltipContent>
                  <p>{address}</p>
                </TooltipContent>
              </Tooltip>

              <TxHistoryModal />

              <Button
                variant="ghost"
                size="sm"
                onClick={handleDisconnect}
                className="text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
              >
                Desconectar
              </Button>
            </>
          ) : (
            <WalletModal />
          )}
        </div>
      </div>
    </nav>
  );
}
