import React from "react";

import {
  WalletManager,
} from "@txnlab/use-wallet";

import {
  WalletProvider,
} from "@txnlab/use-wallet-react";

import { pera } from "@txnlab/use-wallet-pera";

const walletManager = new WalletManager({
  wallets: [
    pera(),
  ],
  defaultNetwork: "testnet",
});

export { walletManager };

interface Props {
  children: React.ReactNode;
}

export default function AppWalletProvider({
  children,
}: Props) {
  return (
    <WalletProvider manager={walletManager}>
      {children}
    </WalletProvider>
  );
}