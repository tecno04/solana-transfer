import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletSync } from "@/hooks/useWalletSync";
import { useWalletStore } from "@/store/useWalletStore";
import { Landing } from "@/components/Landing";
import { Navbar } from "@/components/Navbar";
import { TransferCard } from "@/components/TransferCard";
import { ExplorerCard } from "@/components/ExplorerCard";

export default function App() {
  useWalletSync();

  const { connected } = useWallet();
  const { isAuthorized } = useWalletStore();

  if (!connected || !isAuthorized) {
    return <Landing />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TransferCard />
          <ExplorerCard />
        </div>
      </main>
    </div>
  );
}
