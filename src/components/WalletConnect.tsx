import { useWallet } from "@txnlab/use-wallet-react";

export default function WalletConnect() {
  const {
    wallets,
    activeAccount,
  } = useWallet();

  const peraWallet = wallets.find(
    (wallet) => wallet.walletKey === "pera"
  );

  const address = activeAccount?.address;

  const handleConnect = async () => {
    try {
      if (!peraWallet) {
        console.error("Pera Wallet is not available.");
        return;
      }

      await peraWallet.connect();
    } catch (error) {
      console.error(
        "Pera Wallet connection failed:",
        error
      );
    }
  };

  const handleDisconnect = async () => {
    try {
      if (!peraWallet) {
        return;
      }

      await peraWallet.disconnect();
    } catch (error) {
      console.error(
        "Pera Wallet disconnect failed:",
        error
      );
    }
  };

  return (
    <div className="flex items-center">
      {!address ? (
        <button
          type="button"
          onClick={handleConnect}
          className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          Connect Pera
        </button>
      ) : (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />

            <span className="text-xs font-medium text-emerald-400">
              Pera Connected
            </span>
          </div>

          <div className="hidden rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-400 sm:block">
            {address.slice(0, 6)}...
            {address.slice(-6)}
          </div>

          <button
            type="button"
            onClick={handleDisconnect}
            className="rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400 transition hover:border-white/20 hover:text-white"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}