import { x402Client } from "@x402/core/client";
import { wrapFetchWithPayment } from "@x402/fetch";
import { ExactAvmScheme } from "@x402/avm/exact/client";
import type { ClientAvmSigner } from "@x402/avm";
import { AlgorandClient } from "@algorandfoundation/algokit-utils/algorand-client";

import {
  saveAIHistory,
} from "./aiHistory";

const X402_SERVER =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:4021";

const ALGORAND_TESTNET_CAIP2 =
  "algorand:SGO1GKSzyE7IEPItTxCByw9x8FmnrCDexi9/cOUJOiI=";

const ALGOD_URL =
  "https://testnet-api.algonode.cloud";

const VALIDITY_WINDOW = 1000;

/* =====================================================
   TYPES
===================================================== */

export interface MarketingData {
  product: string;
  audience: string;
  goal: string;
  description: string;
}

export interface MarketingResponse {
  success?: boolean;
  message?: string;
  strategy?: string;
  service?: string;

  payment?: {
    verified?: boolean;
    network?: string;
    asset?: string;
    assetId?: string;
    price?: string;
    receiver?: string;
  };

  timestamp?: string;

  [key: string]: unknown;
}

export interface BusinessIdeasData {
  interest: string;
  audience: string;
  problem: string;
  constraints?: string;
}

export interface BusinessIdeasResponse {
  success?: boolean;
  message?: string;
  ideas?: string;
  service?: string;

  payment?: {
    verified?: boolean;
    network?: string;
    asset?: string;
    assetId?: string;
    price?: string;
    receiver?: string;
  };

  timestamp?: string;

  [key: string]: unknown;
}

export interface SocialContentData {
  platform: string;
  topic: string;
  audience: string;
  goal: string;
  tone: string;
}

export interface SocialContentResponse {
  success?: boolean;
  message?: string;
  content?: string;
  service?: string;

  payment?: {
    verified?: boolean;
    network?: string;
    asset?: string;
    assetId?: string;
    price?: string;
    receiver?: string;
  };

  timestamp?: string;

  [key: string]: unknown;
}

export interface WebsiteBlueprintData {
  idea: string;
  audience: string;
  purpose: string;
  style: string;
}

export interface WebsiteBlueprintResponse {
  success?: boolean;
  message?: string;
  blueprint?: string;
  service?: string;

  payment?: {
    verified?: boolean;
    network?: string;
    asset?: string;
    assetId?: string;
    price?: string;
    receiver?: string;
  };

  timestamp?: string;

  [key: string]: unknown;
}

/* =====================================================
   ALGORAND CLIENT
===================================================== */

function createAlgorandClient(): AlgorandClient {
  return AlgorandClient
    .testNet()
    .setDefaultValidityWindow(
      VALIDITY_WINDOW
    );
}

/* =====================================================
   X402 CLIENT
===================================================== */

function createX402Client(
  address: string,
  signTransactions: (
    txns: Uint8Array[],
    indexesToSign?: number[]
  ) => Promise<
    (Uint8Array | null)[]
  >
) {
  const signer: ClientAvmSigner = {
    address,

    signTransactions: async (
      txns,
      indexesToSign
    ) => {
      console.log("");

      console.log(
        "========== x402 WALLET SIGNING =========="
      );

      console.log(
        "Wallet:",
        address
      );

      console.log(
        "Transactions:",
        txns.length
      );

      console.log(
        "Indexes:",
        indexesToSign
      );

      try {
        const signed =
          await signTransactions(
            txns,
            indexesToSign
          );

        console.log(
          "Signed:",
          signed.map(
            (tx) =>
              tx !== null
          )
        );

        console.log(
          "========================================"
        );

        return signed;
      } catch (error) {
        console.error(
          "Pera signing failed:",
          error
        );

        throw error;
      }
    },
  };

  const algorandClient =
    createAlgorandClient();

  const scheme =
    new ExactAvmScheme(
      signer,
      {
        algorandClient,
      }
    );

  const client =
    new x402Client();

  client.register(
    ALGORAND_TESTNET_CAIP2,
    scheme
  );

  console.log("");

  console.log(
    "========== x402 CLIENT READY =========="
  );

  console.log(
    "Network:",
    ALGORAND_TESTNET_CAIP2
  );

  console.log(
    "Algod:",
    ALGOD_URL
  );

  console.log(
    "Scheme:",
    "exact"
  );

  console.log(
    "Validity window:",
    `${VALIDITY_WINDOW} rounds`
  );

  console.log(
    "========================================"
  );

  return client;
}

/* =====================================================
   EXTRACT AI RESULT
===================================================== */

function extractAIResult(
  result: unknown
): string {
  if (
    typeof result !==
      "object" ||
    result === null
  ) {
    return "";
  }

  const object =
    result as Record<
      string,
      unknown
    >;

  if (
    typeof object.strategy ===
    "string"
  ) {
    return object.strategy;
  }

  if (
    typeof object.ideas ===
    "string"
  ) {
    return object.ideas;
  }

  if (
    typeof object.content ===
    "string"
  ) {
    return object.content;
  }

  if (
    typeof object.blueprint ===
    "string"
  ) {
    return object.blueprint;
  }

  return "";
}

/* =====================================================
   SAVE AI HISTORY
===================================================== */

function saveSuccessfulAIResult<T>(
  result: T,
  endpoint: string,
  data: unknown,
  address: string,
  serviceName: string
): void {
  try {
    const generatedResult =
      extractAIResult(result);

    if (!generatedResult) {
      console.log(
        "No AI result found to save."
      );

      return;
    }

    const input =
      data &&
      typeof data === "object"
        ? (
            data as Record<
              string,
              unknown
            >
          )
        : {};

    saveAIHistory({
      service:
        serviceName,

      endpoint,

      wallet:
        address,

      timestamp:
        new Date().toISOString(),

      paymentVerified:
        true,

      price:
        "0.01 USDC",

      network:
        "Algorand TestNet",

      input,

      result:
        generatedResult,
    });

    console.log(
      "AI result saved to history."
    );
  } catch (error) {
    /*
     * History is optional.
     *
     * Never allow a local-storage
     * failure to break a successful
     * payment or AI response.
     */

    console.error(
      "Unable to save AI history:",
      error
    );
  }
}

/* =====================================================
   SHARED PAID REQUEST
===================================================== */

async function executePaidRequest<T>(
  endpoint: string,
  data: unknown,
  address: string,
  signTransactions: (
    txns: Uint8Array[],
    indexesToSign?: number[]
  ) => Promise<
    (Uint8Array | null)[]
  >,
  successValidator: (
    result: T
  ) => boolean,
  successError: string,
  serviceName: string
): Promise<T> {

  if (!address) {
    throw new Error(
      "Pera Wallet is not connected."
    );
  }

  if (!signTransactions) {
    throw new Error(
      "Pera Wallet signing function is unavailable."
    );
  }

  const client =
    createX402Client(
      address,
      signTransactions
    );

  const paidFetch =
    wrapFetchWithPayment(
      fetch,
      client
    );

  console.log("");

  console.log(
    "========== SKILLPAY x402 REQUEST =========="
  );

  console.log(
    "Service:",
    serviceName
  );

  console.log(
    "Wallet:",
    address
  );

  console.log(
    "Endpoint:",
    `${X402_SERVER}${endpoint}`
  );

  console.log(
    "Network:",
    "Algorand TestNet"
  );

  console.log(
    "Price:",
    "0.01 USDC"
  );

  console.log(
    "Validity:",
    `${VALIDITY_WINDOW} rounds`
  );

  console.log(
    "============================================"
  );

  let response: Response;

  try {
    response =
      await paidFetch(
        `${X402_SERVER}${endpoint}`,
        {
          method:
            "POST",

          headers: {
            "Content-Type":
              "application/json",

            Accept:
              "application/json",
          },

          body:
            JSON.stringify(
              data
            ),
        }
      );
  } catch (error) {
    console.error("");

    console.error(
      "========== x402 FETCH ERROR =========="
    );

    console.error(error);

    console.error(
      "======================================"
    );

    throw new Error(
      `x402 request failed: ${
        error instanceof Error
          ? error.message
          : String(error)
      }`
    );
  }

  const responseText =
    await response.text();

  console.log("");

  console.log(
    "========== x402 RESPONSE =========="
  );

  console.log(
    "HTTP status:",
    response.status
  );

  console.log(
    "Status text:",
    response.statusText
  );

  console.log(
    "Response:",
    responseText ||
      "(empty)"
  );

  console.log(
    "==================================="
  );

  /* ---------------------------------------------------
     SUCCESS
  --------------------------------------------------- */

  if (response.ok) {

    if (
      !responseText.trim()
    ) {
      throw new Error(
        "Server returned an empty successful response."
      );
    }

    let result: T;

    try {
      result =
        JSON.parse(
          responseText
        ) as T;
    } catch {
      console.error(
        "Invalid JSON from server:",
        responseText
      );

      throw new Error(
        "Server returned invalid JSON."
      );
    }

    if (
      !successValidator(
        result
      )
    ) {
      console.error(
        "Unexpected server response:",
        result
      );

      throw new Error(
        successError
      );
    }

    console.log("");

    console.log(
      "========== x402 SUCCESS =========="
    );

    console.log(
      "Service:",
      serviceName
    );

    console.log(
      "=================================="
    );

    /*
     * =================================================
     * SAVE SUCCESSFUL AI RESULT
     * =================================================
     *
     * Payment has already been processed.
     *
     * This only saves the generated result
     * locally for the AI History page.
     */

    saveSuccessfulAIResult(
      result,
      endpoint,
      data,
      address,
      serviceName
    );

    return result;
  }

  /* ---------------------------------------------------
     ERROR
  --------------------------------------------------- */

  let errorMessage =
    responseText.trim();

  if (!errorMessage) {
    errorMessage =
      "The server returned no error details.";
  }

  let parsedError: unknown =
    null;

  try {
    parsedError =
      JSON.parse(
        errorMessage
      );
  } catch {
    parsedError =
      null;
  }

  console.error("");

  console.error(
    "========== x402 REQUEST FAILED =========="
  );

  console.error(
    "HTTP status:",
    response.status
  );

  console.error(
    "Server response:",
    parsedError ??
      errorMessage
  );

  console.error(
    "=========================================="
  );

  throw new Error(
    `x402 payment failed (${response.status}). ${errorMessage}`
  );
}

/* =====================================================
   MARKETING STRATEGY
===================================================== */

export async function requestPaidMarketing(
  data: MarketingData,
  address: string,
  signTransactions: (
    txns: Uint8Array[],
    indexesToSign?: number[]
  ) => Promise<
    (Uint8Array | null)[]
  >
): Promise<MarketingResponse> {

  return executePaidRequest<MarketingResponse>(
    "/api/x402/marketing",

    data,

    address,

    signTransactions,

    (result) =>
      typeof result.strategy ===
      "string",

    "Payment succeeded, but no AI strategy was returned.",

    "Marketing Strategy"
  );
}

/* =====================================================
   BUSINESS IDEAS
===================================================== */

export async function requestPaidBusinessIdeas(
  data: BusinessIdeasData,
  address: string,
  signTransactions: (
    txns: Uint8Array[],
    indexesToSign?: number[]
  ) => Promise<
    (Uint8Array | null)[]
  >
): Promise<BusinessIdeasResponse> {

  return executePaidRequest<BusinessIdeasResponse>(
    "/api/x402/business",

    data,

    address,

    signTransactions,

    (result) =>
      typeof result.ideas ===
      "string",

    "Payment succeeded, but no AI business ideas were returned.",

    "Business Ideas"
  );
}

/* =====================================================
   SOCIAL CONTENT
===================================================== */

export async function requestPaidSocialContent(
  data: SocialContentData,
  address: string,
  signTransactions: (
    txns: Uint8Array[],
    indexesToSign?: number[]
  ) => Promise<
    (Uint8Array | null)[]
  >
): Promise<SocialContentResponse> {

  return executePaidRequest<SocialContentResponse>(
    "/api/x402/social",

    data,

    address,

    signTransactions,

    (result) =>
      typeof result.content ===
      "string",

    "Payment succeeded, but no AI social content was returned.",

    "Social Content"
  );
}

/* =====================================================
   WEBSITE BLUEPRINT
===================================================== */

export async function requestPaidWebsiteBlueprint(
  data: WebsiteBlueprintData,
  address: string,
  signTransactions: (
    txns: Uint8Array[],
    indexesToSign?: number[]
  ) => Promise<
    (Uint8Array | null)[]
  >
): Promise<WebsiteBlueprintResponse> {

  return executePaidRequest<WebsiteBlueprintResponse>(
    "/api/x402/website",

    data,

    address,

    signTransactions,

    (result) =>
      typeof result.blueprint ===
      "string",

    "Payment succeeded, but no AI website blueprint was returned.",

    "Website Blueprint"
  );
}

