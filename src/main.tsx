import React from "react";
import ReactDOM from "react-dom/client";
import { QueryProvider } from "@/providers/QueryProvider";
import { WalletProvider } from "@/providers/WalletProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryProvider>
      <WalletProvider>
        <TooltipProvider>
          <App />
        </TooltipProvider>
      </WalletProvider>
    </QueryProvider>
  </React.StrictMode>
);
