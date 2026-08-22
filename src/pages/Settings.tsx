import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe2,
  LockKeyhole,
  Network,
  RefreshCw,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useState,
} from "react";

interface HealthResponse {
  success: boolean;
  service?: string;
  network?: string;
  networkId?: string;
  paymentAsset?: string;
  assetId?: string;
  price?: string;
  receiver?: string;
  facilitator?: string;
  maxTimeoutSeconds?: number;
}

const API_URL = "http://localhost:4021";

function Settings() {
  const [health, setHealth] =
    useState<HealthResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [copied, setCopied] =
    useState("");

  const loadHealth = useCallback(
    async () => {
      setLoading(true);
      setError("");

      try {
        const response =
          await fetch(`${API_URL}/health`);

        const data =
          (await response.json()) as HealthResponse;

        if (!response.ok || !data.success) {
          throw new Error(
            "Unable to load SkillPay configuration."
          );
        }

        setHealth(data);
      } catch (err) {
        console.error(
          "Settings health error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Unable to connect to the SkillPay backend."
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadHealth();
  }, [loadHealth]);

  const copyValue = async (
    value: string,
    label: string
  ) => {
    try {
      await navigator.clipboard.writeText(
        value
      );

      setCopied(label);

      window.setTimeout(() => {
        setCopied("");
      }, 1800);
    } catch (err) {
      console.error(
        "Clipboard error:",
        err
      );
    }
  };

  const receiver =
    health?.receiver || "";

  return (
    <div className="min-h-screen bg-[#050505] px-4 py-8 text-white sm:px-6 md:px-10 lg:py-10">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="text-sm text-violet-400">
              Configuration center
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Settings
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500 sm:text-base">
              Inspect your wallet, network,
              payment infrastructure, and
              production readiness.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              void loadHealth()
            }
            disabled={loading}
            className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-zinc-400 transition hover:bg-white/[0.06] hover:text-white disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />

            Refresh status
          </button>

        </div>

        {/* ERROR */}

        {error && (
          <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/[0.05] p-5">

            <p className="text-sm font-medium text-red-400">
              Backend unavailable
            </p>

            <p className="mt-1 text-xs text-zinc-600">
              {error}
            </p>

          </div>
        )}

        {/* LIVE STATUS */}

        <div className="mt-8 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.04] p-5">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10">
                <ShieldCheck
                  size={20}
                  className="text-emerald-400"
                />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Payment infrastructure
                </p>

                <p className="mt-1 text-xs text-zinc-600">
                  {loading
                    ? "Checking backend..."
                    : health?.success
                      ? "All core payment services are responding."
                      : "Unable to verify services."}
                </p>
              </div>

            </div>

            <span className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

              {health?.success
                ? "OPERATIONAL"
                : "CHECKING"}
            </span>

          </div>

        </div>

        {/* NETWORK + PAYMENT CONFIG */}

        <div className="mt-6 grid gap-6 lg:grid-cols-2">

          {/* NETWORK */}

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

            <SectionHeader
              icon={<Network size={18} />}
              title="Network"
              description="Current blockchain environment"
            />

            <div className="mt-6 space-y-4">

              <InfoRow
                label="Network"
                value={
                  health?.network ||
                  "Algorand TestNet"
                }
                icon={<Globe2 size={15} />}
              />

              <InfoRow
                label="Network ID"
                value={
                  health?.networkId ||
                  "—"
                }
                icon={<Network size={15} />}
                showCopyButton={
                  Boolean(
                    health?.networkId
                  )
                }
                onCopy={
                  health?.networkId
                    ? () =>
                        void copyValue(
                          health.networkId!,
                          "network"
                        )
                    : undefined
                }
                copied={
                  copied === "network"
                }
              />

              <InfoRow
                label="Payment asset"
                value={
                  health?.paymentAsset ||
                  "USDC"
                }
                icon={<Wallet size={15} />}
              />

              <InfoRow
                label="Asset ID"
                value={
                  health?.assetId ||
                  "10458941"
                }
                icon={<Zap size={15} />}
                showCopyButton={
                  Boolean(
                    health?.assetId
                  )
                }
                onCopy={
                  health?.assetId
                    ? () =>
                        void copyValue(
                          health.assetId!,
                          "asset"
                        )
                    : undefined
                }
                copied={
                  copied === "asset"
                }
              />

            </div>

          </section>

          {/* PAYMENT CONFIGURATION */}

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

            <SectionHeader
              icon={<Wallet size={18} />}
              title="Payment configuration"
              description="Current x402 service configuration"
            />

            <div className="mt-6 space-y-4">

              <InfoRow
                label="Price"
                value={
                  health?.price
                    ? `${health.price} USDC`
                    : "0.01 USDC"
                }
                icon={<Zap size={15} />}
              />

              <InfoRow
                label="Scheme"
                value="exact"
                icon={
                  <CheckCircle2
                    size={15}
                  />
                }
              />

              <InfoRow
                label="Settlement"
                value="GoPlausible"
                icon={
                  <ShieldCheck
                    size={15}
                  />
                }
              />

              <InfoRow
                label="Timeout"
                value={
                  health?.maxTimeoutSeconds
                    ? `${health.maxTimeoutSeconds} seconds`
                    : "300 seconds"
                }
                icon={
                  <LockKeyhole
                    size={15}
                  />
                }
              />

            </div>

          </section>

        </div>

        {/* RECEIVER */}

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <SectionHeader
            icon={<Wallet size={18} />}
            title="Settlement receiver"
            description="Address receiving SkillPay AI USDC payments"
          />

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-black/30 p-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="min-w-0">

              <p className="text-[10px] uppercase tracking-wider text-zinc-700">
                Algorand address
              </p>

              <p className="mt-2 break-all font-mono text-xs text-zinc-400">
                {receiver ||
                  "Loading..."}
              </p>

            </div>

            <div className="flex shrink-0 gap-2">

              {receiver && (
                <button
                  type="button"
                  onClick={() =>
                    void copyValue(
                      receiver,
                      "receiver"
                    )
                  }
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
                >
                  <Copy size={12} />

                  {copied ===
                  "receiver"
                    ? "Copied"
                    : "Copy"}
                </button>
              )}

              {receiver && (
                <a
                  href={`https://testnet.explorer.perawallet.app/address/${receiver}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
                >
                  Explorer
                  <ExternalLink
                    size={12}
                  />
                </a>
              )}

            </div>

          </div>

        </section>

        {/* SECURITY */}

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <SectionHeader
            icon={
              <LockKeyhole size={18} />
            }
            title="Security"
            description="How SkillPay protects payment authorization"
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            <SecurityItem text="Wallet signatures required" />

            <SecurityItem text="x402 payment verification" />

            <SecurityItem text="On-chain settlement" />

            <SecurityItem text="Private keys never stored" />

          </div>

        </section>

        {/* PRODUCTION READINESS */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-violet-500/15 bg-gradient-to-r from-violet-500/[0.06] via-transparent to-cyan-500/[0.04] p-6">

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <p className="text-xs uppercase tracking-wider text-violet-400">
                Production readiness
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Core payment infrastructure is live.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
                SkillPay AI currently operates
                on Algorand TestNet. The core
                x402 payment flow, wallet
                authorization, USDC settlement,
                and blockchain verification are
                operational.
              </p>

            </div>

            <div className="grid gap-2 sm:grid-cols-2">

              <ReadinessItem
                label="x402"
                done
              />

              <ReadinessItem
                label="Pera Wallet"
                done
              />

              <ReadinessItem
                label="USDC"
                done
              />

              <ReadinessItem
                label="GoPlausible"
                done
              />

              <ReadinessItem
                label="Algorand TestNet"
                done
              />

              <ReadinessItem
                label="MainNet deployment"
                done={false}
              />

            </div>

          </div>

        </section>

        <p className="pb-8 pt-6 text-center text-[10px] text-zinc-700">
          SkillPay AI · x402 · Algorand ·
          Pay-per-use AI
        </p>

      </div>
    </div>
  );
}

/* =========================================================
   SECTION HEADER
========================================================= */

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-zinc-400">
        {icon}
      </div>

      <div>
        <h2 className="text-sm font-semibold">
          {title}
        </h2>

        <p className="mt-1 text-xs text-zinc-700">
          {description}
        </p>
      </div>

    </div>
  );
}

/* =========================================================
   INFO ROW
========================================================= */

function InfoRow({
  label,
  value,
  icon,
  showCopyButton = false,
  onCopy,
  copied = false,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  showCopyButton?: boolean;
  onCopy?: () => void;
  copied?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-black/20 p-4">

      <div className="flex min-w-0 items-center gap-3">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] text-zinc-600">
          {icon}
        </div>

        <div className="min-w-0">

          <p className="text-[10px] text-zinc-700">
            {label}
          </p>

          <p className="mt-1 truncate text-xs font-medium text-zinc-400">
            {value}
          </p>

        </div>

      </div>

      {showCopyButton &&
        onCopy && (
          <button
            type="button"
            onClick={onCopy}
            className="shrink-0 rounded-lg p-2 text-zinc-700 transition hover:bg-white/[0.05] hover:text-white"
            title={`Copy ${label}`}
          >
            {copied ? (
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
            ) : (
              <Copy size={14} />
            )}
          </button>
        )}

    </div>
  );
}

/* =========================================================
   SECURITY ITEM
========================================================= */

function SecurityItem({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.03] p-4">

      <CheckCircle2
        size={15}
        className="shrink-0 text-emerald-400"
      />

      <span className="text-xs text-zinc-500">
        {text}
      </span>

    </div>
  );
}

/* =========================================================
   READINESS ITEM
========================================================= */

function ReadinessItem({
  label,
  done = false,
}: {
  label: string;
  done?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2">

      {done ? (
        <CheckCircle2
          size={13}
          className="text-emerald-400"
        />
      ) : (
        <span className="h-2 w-2 rounded-full border border-zinc-700" />
      )}

      <span
        className={
          done
            ? "text-[10px] text-zinc-400"
            : "text-[10px] text-zinc-700"
        }
      >
        {label}
      </span>

    </div>
  );
}

export default Settings;