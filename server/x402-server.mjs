import "dotenv/config";

import { Hono } from "hono";
import { serve } from "@hono/node-server";

import {
  paymentMiddleware,
  x402ResourceServer,
} from "@x402/hono";

import {
  HTTPFacilitatorClient,
} from "@x402/core/server";

import {
  ExactAvmScheme,
} from "@x402/avm/exact/server";

import {
  USDC_TESTNET_ASA_ID,
} from "@x402/avm";

import {
  GoogleGenAI,
} from "@google/genai";

/* =====================================================
   CONFIGURATION
===================================================== */

const PORT =
  Number(process.env.PORT) || 4021;

const HOST =
  process.env.HOST || "0.0.0.0";

const PRICE =
  process.env.MARKETING_PRICE_USDC ||
  "0.01";

const RECEIVER_ADDRESS =
  process.env.SKILLPAY_RECEIVER_ADDRESS;

const FACILITATOR_URL =
  process.env.FACILITATOR_URL ||
  "https://facilitator.goplausible.xyz";

const USDC_ASSET_ID =
  process.env.USDC_ASSET_ID ||
  String(USDC_TESTNET_ASA_ID);

const ALGORAND_TESTNET_CAIP2 =
  "algorand:SGO1GKSzyE7IEPItTxCByw9x8FmnrCDexi9/cOUJOiI=";

const INDEXER_URL =
  process.env.INDEXER_URL ||
  "https://testnet-idx.algonode.cloud";

/* =====================================================
   CORS ORIGINS
===================================================== */

/*
 * The backend supports:
 *
 * 1. Local development
 * 2. Current Vercel deployment
 * 3. Permanent Vercel domain
 *
 * FRONTEND_ORIGIN can contain additional comma-separated
 * origins from Render or local .env.
 */

const DEFAULT_FRONTEND_ORIGINS = [
  "http://localhost:5173",
  "https://skillpay-omvhhna6e-akmv.vercel.app",
  "https://skillpay-ai.vercel.app",
];

const ENV_FRONTEND_ORIGINS =
  (
    process.env.FRONTEND_ORIGIN ||
    ""
  )
    .split(",")
    .map(
      (origin) =>
        origin.trim()
    )
    .filter(Boolean);

const FRONTEND_ORIGINS = [
  ...new Set([
    ...DEFAULT_FRONTEND_ORIGINS,
    ...ENV_FRONTEND_ORIGINS,
  ]),
];

/* =====================================================
   VALIDATION
===================================================== */

if (!RECEIVER_ADDRESS) {
  console.error("");
  console.error(
    "ERROR: SKILLPAY_RECEIVER_ADDRESS is missing."
  );
  console.error("");
  process.exit(1);
}

if (!process.env.GEMINI_API_KEY) {
  console.error("");
  console.error(
    "ERROR: GEMINI_API_KEY is missing."
  );
  console.error("");
  process.exit(1);
}

/* =====================================================
   GEMINI
===================================================== */

const ai =
  new GoogleGenAI({
    apiKey:
      process.env.GEMINI_API_KEY,
  });

/* =====================================================
   GOPLAUSIBLE FACILITATOR
===================================================== */

const facilitatorClient =
  new HTTPFacilitatorClient({
    url:
      FACILITATOR_URL,
  });

/* =====================================================
   FACILITATOR SETTLEMENT DEBUG
===================================================== */

const originalSettle =
  facilitatorClient.settle.bind(
    facilitatorClient
  );

facilitatorClient.settle =
  async (
    paymentPayload,
    paymentRequirements
  ) => {

    console.log("");
    console.log(
      "=========================================="
    );
    console.log(
      "GO PLAUSIBLE SETTLEMENT REQUEST"
    );
    console.log(
      "=========================================="
    );

    console.log(
      "Network:",
      paymentRequirements?.network
    );

    console.log(
      "Scheme:",
      paymentRequirements?.scheme
    );

    console.log(
      "Amount:",
      paymentRequirements?.amount
    );

    console.log(
      "Asset:",
      paymentRequirements?.asset
    );

    console.log(
      "PayTo:",
      paymentRequirements?.payTo
    );

    console.log(
      "Payment payload received:",
      Boolean(paymentPayload)
    );

    try {

      const result =
        await originalSettle(
          paymentPayload,
          paymentRequirements
        );

      console.log("");
      console.log(
        "=========================================="
      );
      console.log(
        "GO PLAUSIBLE SETTLEMENT RESPONSE"
      );
      console.log(
        "=========================================="
      );

      console.log(
        JSON.stringify(
          result,
          null,
          2
        )
      );

      console.log(
        "=========================================="
      );

      return result;

    } catch (error) {

      console.error("");
      console.error(
        "=========================================="
      );
      console.error(
        "GO PLAUSIBLE SETTLEMENT ERROR"
      );
      console.error(
        "=========================================="
      );

      console.error(
        "Name:",
        error?.name
      );

      console.error(
        "Message:",
        error?.message
      );

      console.error(
        "Stack:",
        error?.stack
      );

      console.error(
        "=========================================="
      );

      throw error;
    }
  };

/* =====================================================
   X402 RESOURCE SERVER
===================================================== */

const x402Server =
  new x402ResourceServer(
    facilitatorClient
  );

/* =====================================================
   REGISTER ALGORAND EXACT SCHEME
===================================================== */

x402Server.register(
  ALGORAND_TESTNET_CAIP2,
  new ExactAvmScheme()
);

/* =====================================================
   HONO APP
===================================================== */

const app =
  new Hono();

/* =====================================================
   CORS CONFIGURATION
===================================================== */

const ALLOWED_HEADERS = [
  "Content-Type",
  "Accept",
  "Payment-Signature",
  "payment-signature",
  "Access-Control-Expose-Headers",
  "access-control-expose-headers",
].join(", ");

const EXPOSED_HEADERS = [
  "PAYMENT-REQUIRED",
  "PAYMENT-RESPONSE",
  "PAYMENT-SIGNATURE",
].join(", ");

/* =====================================================
   CORS MIDDLEWARE
===================================================== */

app.use(
  "*",
  async (
    c,
    next
  ) => {

    const requestOrigin =
      c.req.header(
        "Origin"
      );

    const allowedOrigin =
      requestOrigin &&
      FRONTEND_ORIGINS.includes(
        requestOrigin
      )
        ? requestOrigin
        : null;

    console.log(
      "CORS Origin:",
      requestOrigin || "(none)"
    );

    /*
     * ---------------------------------------------------
     * PREFLIGHT REQUEST
     * ---------------------------------------------------
     */

    if (
      c.req.method ===
      "OPTIONS"
    ) {

      console.log(
        "CORS preflight:",
        allowedOrigin
          ? "ALLOWED"
          : "BLOCKED"
      );

      if (
        !allowedOrigin
      ) {

        return new Response(
          null,
          {
            status:
              403,

            headers: {
              "Vary":
                "Origin, Access-Control-Request-Headers",

              "Content-Type":
                "text/plain",
            },
          }
        );
      }

      return new Response(
        null,
        {
          status:
            204,

          headers: {
            "Access-Control-Allow-Origin":
              allowedOrigin,

            "Access-Control-Allow-Methods":
              "GET, POST, OPTIONS",

            "Access-Control-Allow-Headers":
              ALLOWED_HEADERS,

            "Access-Control-Expose-Headers":
              EXPOSED_HEADERS,

            "Access-Control-Max-Age":
              "86400",

            "Vary":
              "Origin, Access-Control-Request-Headers",
          },
        }
      );
    }

    /*
     * ---------------------------------------------------
     * NORMAL REQUEST
     * ---------------------------------------------------
     */

    await next();

    /*
     * ---------------------------------------------------
     * ADD CORS HEADERS
     * ---------------------------------------------------
     */

    if (
      allowedOrigin
    ) {

      const headers =
        new Headers(
          c.res.headers
        );

      headers.set(
        "Access-Control-Allow-Origin",
        allowedOrigin
      );

      headers.set(
        "Access-Control-Allow-Methods",
        "GET, POST, OPTIONS"
      );

      headers.set(
        "Access-Control-Allow-Headers",
        ALLOWED_HEADERS
      );

      headers.set(
        "Access-Control-Expose-Headers",
        EXPOSED_HEADERS
      );

      headers.set(
        "Vary",
        "Origin, Access-Control-Request-Headers"
      );

      c.res =
        new Response(
          c.res.body,
          {
            status:
              c.res.status,

            statusText:
              c.res.statusText,

            headers,
          }
        );
    }
  }
);

/* =====================================================
   HEALTH CHECK
===================================================== */

app.get(
  "/health",
  (c) => {

    return c.json({
      success:
        true,

      service:
        "SkillPay AI x402",

      network:
        "Algorand TestNet",

      networkId:
        ALGORAND_TESTNET_CAIP2,

      paymentAsset:
        "USDC",

      assetId:
        String(
          USDC_ASSET_ID
        ),

      price:
        PRICE,

      receiver:
        RECEIVER_ADDRESS,

      facilitator:
        FACILITATOR_URL,

      maxTimeoutSeconds:
        300,
    });
  }
);

/* =====================================================
   REQUEST DEBUG
===================================================== */

app.use(
  "*",
  async (
    c,
    next
  ) => {

    if (
      c.req.method ===
        "POST" &&
      c.req.path.startsWith(
        "/api/x402/"
      )
    ) {

      console.log("");

      console.log(
        "========== x402 REQUEST DEBUG =========="
      );

      console.log(
        "Origin:",
        c.req.header(
          "Origin"
        )
      );

      console.log(
        "Path:",
        c.req.path
      );

      const paymentSignature =
        c.req.header(
          "PAYMENT-SIGNATURE"
        );

      console.log(
        "PAYMENT-SIGNATURE present:",
        Boolean(
          paymentSignature
        )
      );

      if (
        paymentSignature
      ) {

        console.log(
          "PAYMENT-SIGNATURE length:",
          paymentSignature.length
        );
      }

      console.log(
        "========================================"
      );
    }

    await next();
  }
);

/* =====================================================
   PAYMENT CONFIGURATION
===================================================== */

function createPaymentConfig(
  description
) {

  return {
    accepts: [
      {
        scheme:
          "exact",

        network:
          ALGORAND_TESTNET_CAIP2,

        payTo:
          RECEIVER_ADDRESS,

        price:
          `$${PRICE}`,

        maxTimeoutSeconds:
          300,

        extra: {
          asset:
            String(
              USDC_ASSET_ID
            ),
        },
      },
    ],

    description,

    mimeType:
      "application/json",
  };
}

/* =====================================================
   X402 PAYMENT MIDDLEWARE
===================================================== */

app.use(
  paymentMiddleware(
    {

      "POST /api/x402/marketing":
        createPaymentConfig(
          "AI Marketing Strategy generation"
        ),

      "POST /api/x402/business":
        createPaymentConfig(
          "AI Business Ideas generation"
        ),

      "POST /api/x402/social":
        createPaymentConfig(
          "AI Social Content generation"
        ),

      "POST /api/x402/website":
        createPaymentConfig(
          "AI Website Blueprint generation"
        ),

    },

    x402Server
  )
);

/* =====================================================
   GEMINI GENERATION
===================================================== */

async function generateAI(
  prompt
) {

  const models = [
    "gemini-3.6-flash",
    "gemini-3.5-flash-lite",
  ];

  let lastError =
    null;

  for (
    const model of models
  ) {

    console.log("");

    console.log(
      "=========================================="
    );

    console.log(
      `Trying Gemini model: ${model}`
    );

    console.log(
      "=========================================="
    );

    for (
      let attempt = 1;
      attempt <= 3;
      attempt++
    ) {

      try {

        console.log(
          `Gemini attempt ${attempt}/3`
        );

        const response =
          await ai.models.generateContent(
            {
              model,

              contents:
                prompt,
            }
          );

        if (
          !response?.text ||
          !response.text.trim()
        ) {

          throw new Error(
            "Gemini returned an empty response."
          );
        }

        console.log(
          `Gemini success using ${model}`
        );

        return response.text;

      } catch (error) {

        lastError =
          error;

        const message =
          error instanceof Error
            ? error.message
            : String(error);

        console.error(
          `Gemini ${model} attempt ${attempt} failed:`
        );

        console.error(
          message
        );

        const temporary =
          message.includes(
            "503"
          ) ||
          message.includes(
            "UNAVAILABLE"
          ) ||
          message.includes(
            "high demand"
          ) ||
          message.includes(
            "temporarily"
          );

        if (
          !temporary
        ) {
          break;
        }

        if (
          attempt < 3
        ) {

          const retryDelay =
            2000 *
            Math.pow(
              2,
              attempt - 1
            );

          console.log(
            `Retrying in ${retryDelay / 1000} seconds...`
          );

          await new Promise(
            (resolve) =>
              setTimeout(
                resolve,
                retryDelay
              )
          );
        }
      }
    }

    console.log(
      `${model} unavailable. Trying next model...`
    );
  }

  throw (
    lastError ||
    new Error(
      "All Gemini models are currently unavailable."
    )
  );
}

/* =====================================================
   MARKETING STRATEGY
===================================================== */

app.post(
  "/api/x402/marketing",
  async (c) => {

    try {

      const body =
        await c.req.json();

      const {
        product,
        audience,
        goal,
        description,
      } = body;

      if (
        !product ||
        !audience ||
        !goal ||
        !description
      ) {

        return c.json(
          {
            success:
              false,

            message:
              "product, audience, goal and description are required.",
          },
          400
        );
      }

      const prompt = `
You are an expert startup marketing strategist.

Create a practical, specific and actionable
marketing strategy for this business.

PRODUCT:
${product}

TARGET AUDIENCE:
${audience}

MARKETING GOAL:
${goal}

PRODUCT DESCRIPTION:
${description}

Return the strategy using exactly these sections:

## 1. Product Positioning

## 2. Target Audience

## 3. Unique Value Proposition

## 4. Marketing Channels

## 5. Campaign Ideas

## 6. Social Media Strategy

## 7. Content Ideas

## 8. 30-Day Action Plan

## 9. Key Metrics

Make the strategy highly practical.

Give concrete examples.

Avoid generic statements.

Tailor every recommendation to the
specific product and audience.

The output should be useful to a real
startup founder.
`;

      const strategy =
        await generateAI(
          prompt
        );

      return c.json({
        success:
          true,

        service:
          "SkillPay AI Marketing Strategy",

        strategy,

        payment: {
          verified:
            true,

          network:
            "Algorand TestNet",

          asset:
            "USDC",

          assetId:
            String(
              USDC_ASSET_ID
            ),

          price:
            PRICE,

          receiver:
            RECEIVER_ADDRESS,
        },

        timestamp:
          new Date().toISOString(),
      });

    } catch (error) {

      console.error(
        "MARKETING ERROR:",
        error
      );

      return c.json(
        {
          success:
            false,

          message:
            "Payment was verified, but AI strategy generation failed.",

          error:
            error instanceof Error
              ? error.message
              : String(error),
        },
        500
      );
    }
  }
);

/* =====================================================
   BUSINESS IDEAS
===================================================== */

app.post(
  "/api/x402/business",
  async (c) => {

    try {

      const body =
        await c.req.json();

      const {
        interest,
        audience,
        problem,
        constraints,
      } = body;

      if (
        !interest ||
        !audience ||
        !problem
      ) {

        return c.json(
          {
            success:
              false,

            message:
              "interest, audience and problem are required.",
          },
          400
        );
      }

      const prompt = `
You are an expert startup strategist,
product manager and venture analyst.

Generate five realistic and high-potential
business ideas based on the information below.

INTEREST / INDUSTRY:
${interest}

TARGET AUDIENCE:
${audience}

PROBLEM:
${problem}

CONSTRAINTS:
${
  constraints ||
  "No specific constraints provided."
}

For each idea provide:

## 1. Business Idea

## 2. Problem

## 3. Target Customer

## 4. Solution

## 5. Revenue Model

## 6. MVP

## 7. Competitive Advantage

## 8. Market Potential

## 9. Suggested Tech Stack

## 10. First 30 Days

At the end provide:

## FINAL RECOMMENDATION

Choose the strongest idea and explain why.

Make the ideas specific, practical and
different from each other.

Avoid generic recommendations.
`;

      const ideas =
        await generateAI(
          prompt
        );

      return c.json({
        success:
          true,

        service:
          "SkillPay AI Business Ideas",

        ideas,

        payment: {
          verified:
            true,

          network:
            "Algorand TestNet",

          asset:
            "USDC",

          assetId:
            String(
              USDC_ASSET_ID
            ),

          price:
            PRICE,

          receiver:
            RECEIVER_ADDRESS,
        },

        timestamp:
          new Date().toISOString(),
      });

    } catch (error) {

      console.error(
        "BUSINESS IDEAS ERROR:",
        error
      );

      return c.json(
        {
          success:
            false,

          message:
            "Unable to generate business ideas.",

          error:
            error instanceof Error
              ? error.message
              : String(error),
        },
        500
      );
    }
  }
);

/* =====================================================
   SOCIAL CONTENT
===================================================== */

app.post(
  "/api/x402/social",
  async (c) => {

    try {

      const body =
        await c.req.json();

      const {
        platform,
        topic,
        audience,
        goal,
        tone,
      } = body;

      if (
        !platform ||
        !topic ||
        !audience ||
        !goal ||
        !tone
      ) {

        return c.json(
          {
            success:
              false,

            message:
              "platform, topic, audience, goal and tone are required.",
          },
          400
        );
      }

      const prompt = `
You are an expert social media strategist
and content creator.

Create high-quality social media content.

PLATFORM:
${platform}

TOPIC:
${topic}

TARGET AUDIENCE:
${audience}

GOAL:
${goal}

TONE:
${tone}

Return exactly:

## 1. Main Post

## 2. Hook

## 3. Caption

## 4. Call To Action

## 5. Hashtags

## 6. Alternative Hooks

## 7. Content Ideas

## 8. Posting Strategy

Make the content natural,
specific and ready to publish.
`;

      const content =
        await generateAI(
          prompt
        );

      return c.json({
        success:
          true,

        service:
          "SkillPay AI Social Content",

        content,

        payment: {
          verified:
            true,

          network:
            "Algorand TestNet",

          asset:
            "USDC",

          assetId:
            String(
              USDC_ASSET_ID
            ),

          price:
            PRICE,

          receiver:
            RECEIVER_ADDRESS,
        },

        timestamp:
          new Date().toISOString(),
      });

    } catch (error) {

      console.error(
        "SOCIAL CONTENT ERROR:",
        error
      );

      return c.json(
        {
          success:
            false,

          message:
            "Unable to generate social content.",

          error:
            error instanceof Error
              ? error.message
              : String(error),
        },
        500
      );
    }
  }
);

/* =====================================================
   WEBSITE BLUEPRINT
===================================================== */

app.post(
  "/api/x402/website",
  async (c) => {

    try {

      const body =
        await c.req.json();

      const {
        idea,
        audience,
        purpose,
        style,
      } = body;

      if (
        !idea ||
        !audience ||
        !purpose ||
        !style
      ) {

        return c.json(
          {
            success:
              false,

            message:
              "idea, audience, purpose and style are required.",
          },
          400
        );
      }

      const prompt = `
You are an expert product designer,
UX strategist and senior web architect.

Create a complete website blueprint.

WEBSITE IDEA:
${idea}

TARGET AUDIENCE:
${audience}

PURPOSE:
${purpose}

DESIGN STYLE:
${style}

Return exactly:

## 1. Website Concept

## 2. User Journey

## 3. Sitemap

## 4. Homepage Structure

## 5. Core Features

## 6. UI / UX Direction

## 7. Visual Design System

## 8. Content Strategy

## 9. Technical Architecture

## 10. MVP

## 11. Launch Strategy

## 12. Future Enhancements

Make the blueprint specific,
practical and implementation-ready.
`;

      const blueprint =
        await generateAI(
          prompt
        );

      return c.json({
        success:
          true,

        service:
          "SkillPay AI Website Blueprint",

        blueprint,

        payment: {
          verified:
            true,

          network:
            "Algorand TestNet",

          asset:
            "USDC",

          assetId:
            String(
              USDC_ASSET_ID
            ),

          price:
            PRICE,

          receiver:
            RECEIVER_ADDRESS,
        },

        timestamp:
          new Date().toISOString(),
      });

    } catch (error) {

      console.error(
        "WEBSITE BLUEPRINT ERROR:",
        error
      );

      return c.json(
        {
          success:
            false,

          message:
            "Unable to generate website blueprint.",

          error:
            error instanceof Error
              ? error.message
              : String(error),
        },
        500
      );
    }
  }
);

/* =====================================================
   ALGORAND ACTIVITY
===================================================== */

app.get(
  "/api/activity",
  async (c) => {

    try {

      const limitParam =
        Number(
          c.req.query(
            "limit"
          )
        ) || 50;

      const limit =
        Math.min(
          Math.max(
            limitParam,
            1
          ),
          100
        );

      const url =
        new URL(
          `${INDEXER_URL}/v2/accounts/${RECEIVER_ADDRESS}/transactions`
        );

      url.searchParams.set(
        "asset-id",
        String(
          USDC_ASSET_ID
        )
      );

      url.searchParams.set(
        "tx-type",
        "axfer"
      );

      url.searchParams.set(
        "address-role",
        "receiver"
      );

      url.searchParams.set(
        "limit",
        String(
          limit
        )
      );

      console.log("");

      console.log(
        "========== ACTIVITY INDEXER =========="
      );

      console.log(
        "Indexer:",
        url.toString()
      );

      const response =
        await fetch(
          url
        );

      if (
        !response.ok
      ) {

        const errorText =
          await response.text();

        throw new Error(
          `Algorand Indexer returned ${response.status}: ${errorText}`
        );
      }

      const data =
        await response.json();

      const transactions =
        Array.isArray(
          data.transactions
        )
          ? data.transactions
          : [];

      const payments =
        transactions
          .map(
            (tx) => {

              const assetTransfer =
                tx[
                  "asset-transfer-transaction"
                ];

              const rawAmount =
                assetTransfer?.amount ??
                0;

              const amount =
                Number(
                  rawAmount
                ) /
                1_000_000;

              return {
                id:
                  tx.id ||
                  null,

                sender:
                  tx.sender ||
                  null,

                receiver:
                  assetTransfer?.receiver ||
                  RECEIVER_ADDRESS,

                assetId:
                  String(
                    assetTransfer?.[
                      "asset-id"
                    ] ??
                    USDC_ASSET_ID
                  ),

                amount,

                confirmedRound:
                  tx[
                    "confirmed-round"
                  ] ??
                  null,

                timestamp:
                  tx[
                    "round-time"
                  ]
                    ? new Date(
                        tx[
                          "round-time"
                        ] *
                          1000
                      ).toISOString()
                    : null,

                fee:
                  Number(
                    tx.fee ||
                    0
                  ) /
                  1_000_000,

                type:
                  tx[
                    "tx-type"
                  ] ||
                  "axfer",

                explorerUrl:
                  tx.id
                    ? `https://testnet.explorer.perawallet.app/tx/${tx.id}`
                    : null,
              };
            }
          )
          .filter(
            (payment) =>
              payment.amount ===
                Number(
                  PRICE
                ) &&

              payment.assetId ===
                String(
                  USDC_ASSET_ID
                ) &&

              payment.receiver ===
                RECEIVER_ADDRESS
          );

      payments.sort(
        (a, b) => {

          const aTime =
            a.timestamp
              ? new Date(
                  a.timestamp
                ).getTime()
              : 0;

          const bTime =
            b.timestamp
              ? new Date(
                  b.timestamp
                ).getTime()
              : 0;

          return (
            bTime -
            aTime
          );
        }
      );

      const totalVolume =
        payments.reduce(
          (
            total,
            payment
          ) =>
            total +
            payment.amount,
          0
        );

      const totalTransactions =
        payments.length;

      const successfulTransactions =
        payments.filter(
          (payment) =>
            Boolean(
              payment.confirmedRound
            )
        ).length;

      const averagePayment =
        totalTransactions >
        0
          ? totalVolume /
            totalTransactions
          : 0;

      const latestPayment =
        payments[0] ||
        null;

      console.log(
        "Transactions found:",
        transactions.length
      );

      console.log(
        "SkillPay payments:",
        totalTransactions
      );

      console.log(
        "Total volume:",
        totalVolume,
        "USDC"
      );

      console.log(
        "Average payment:",
        averagePayment,
        "USDC"
      );

      console.log(
        "======================================"
      );

      return c.json({
        success:
          true,

        network:
          "Algorand TestNet",

        asset:
          "USDC",

        assetId:
          String(
            USDC_ASSET_ID
          ),

        receiver:
          RECEIVER_ADDRESS,

        price:
          PRICE,

        totalTransactions,

        successfulTransactions,

        totalVolume,

        averagePayment,

        latestPayment,

        transactions:
          payments,
      });

    } catch (error) {

      console.error("");

      console.error(
        "========== ACTIVITY API ERROR =========="
      );

      console.error(
        error
      );

      console.error(
        "========================================"
      );

      return c.json(
        {
          success:
            false,

          message:
            "Unable to load blockchain payment activity.",

          error:
            error instanceof Error
              ? error.message
              : String(error),

          transactions:
            [],

          totalTransactions:
            0,

          successfulTransactions:
            0,

          totalVolume:
            0,

          averagePayment:
            0,

          latestPayment:
            null,
        },
        500
      );
    }
  }
);

/* =====================================================
   ROOT API INFORMATION
===================================================== */

app.get(
  "/",
  (c) => {

    return c.json({
      success:
        true,

      service:
        "SkillPay AI x402 API",

      status:
        "online",

      network:
        "Algorand TestNet",

      payment:
        `${PRICE} USDC`,

      facilitator:
        FACILITATOR_URL,

      health:
        "/health",

      endpoints: {
        marketing:
          "POST /api/x402/marketing",

        business:
          "POST /api/x402/business",

        social:
          "POST /api/x402/social",

        website:
          "POST /api/x402/website",

        activity:
          "GET /api/activity",
      },
    });
  }
);

/* =====================================================
   ERROR HANDLER
===================================================== */

app.onError(
  (
    error,
    c
  ) => {

    console.error(
      "SERVER ERROR:",
      error
    );

    return c.json(
      {
        success:
          false,

        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      500
    );
  }
);

/* =====================================================
   START SERVER
===================================================== */

serve(
  {
    fetch:
      app.fetch,

    port:
      PORT,

    hostname:
      HOST,
  },

  () => {

    console.log("");

    console.log(
      "=========================================="
    );

    console.log(
      "SKILLPAY AI x402 SERVER"
    );

    console.log(
      "=========================================="
    );

    console.log(
      `Server: http://${HOST}:${PORT}`
    );

    console.log(
      `Health: http://${HOST}:${PORT}/health`
    );

    console.log(
      `Price: ${PRICE} USDC`
    );

    console.log(
      "Network: Algorand TestNet"
    );

    console.log(
      `USDC ASA: ${USDC_ASSET_ID}`
    );

    console.log(
      `Receiver: ${RECEIVER_ADDRESS}`
    );

    console.log(
      `Facilitator: ${FACILITATOR_URL}`
    );

    console.log(
      "Allowed Frontend Origins:"
    );

    FRONTEND_ORIGINS.forEach(
      (origin) => {
        console.log(
          `  - ${origin}`
        );
      }
    );

    console.log(
      "Routes:"
    );

    console.log(
      "  GET  /"
    );

    console.log(
      "  GET  /health"
    );

    console.log(
      "  POST /api/x402/marketing"
    );

    console.log(
      "  POST /api/x402/business"
    );

    console.log(
      "  POST /api/x402/social"
    );

    console.log(
      "  POST /api/x402/website"
    );

    console.log(
      "  GET  /api/activity"
    );

    console.log(
      "=========================================="
    );

    console.log(
      "Server is running. Press Ctrl+C to stop."
    );

    console.log("");
  }
);