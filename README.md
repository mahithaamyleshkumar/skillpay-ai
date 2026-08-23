# SkillPay AI

### Pay for AI only when you use it.

SkillPay AI is a pay-per-use AI service marketplace built around the **x402 payment protocol**, **Algorand TestNet**, **USDC**, and the **GoPlausible facilitator**.

Instead of requiring users to purchase a subscription or maintain credits, SkillPay AI allows users to pay a small amount of USDC only when they request an AI service.

Each paid AI request follows an HTTP 402 payment flow:

```text
User
  ↓
Select AI Service
  ↓
Request sent to SkillPay API
  ↓
HTTP 402 Payment Required
  ↓
Payment requirements returned
  ↓
User approves payment through Pera Wallet
  ↓
0.01 USDC paid on Algorand TestNet
  ↓
GoPlausible verifies / settles payment
  ↓
Payment accepted
  ↓
AI service executes
  ↓
Gemini generates result
  ↓
Result returned to user
```

---

# Table of Contents

1. [What is SkillPay AI?](#what-is-skillpay-ai)
2. [Why SkillPay AI?](#why-skillpay-ai)
3. [Core Features](#core-features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [How x402 Works](#how-x402-works)
7. [How Payment Works](#how-payment-works)
8. [Available AI Services](#available-ai-services)
9. [Project Structure](#project-structure)
10. [Prerequisites](#prerequisites)
11. [Installation](#installation)
12. [Environment Variables](#environment-variables)
13. [Running the Project Locally](#running-the-project-locally)
14. [Testing the Backend](#testing-the-backend)
15. [Testing AI Services](#testing-ai-services)
16. [Building for Production](#building-for-production)
17. [Production Deployment](#production-deployment)
18. [API Endpoints](#api-endpoints)
19. [Payment Configuration](#payment-configuration)
20. [Security](#security)
21. [Troubleshooting](#troubleshooting)
22. [Development Workflow](#development-workflow)
23. [Complete User Flow](#complete-user-flow)
24. [Future Improvements](#future-improvements)
25. [Hackathon Demo](#hackathon-demo)

---

# What is SkillPay AI?

SkillPay AI is a decentralized, pay-per-use AI service platform.

The platform provides multiple AI-powered services through a single interface.

Users connect their Algorand wallet and pay for individual AI requests using USDC.

The platform currently supports:

- AI Marketing Strategy
- AI Business Ideas
- AI Social Content
- AI Website Blueprint
- SkillPay Agent
- AI History
- Payment Activity
- Wallet integration
- x402 payment flow
- Algorand TestNet payments

The core idea is:

> **Don't subscribe to AI. Pay only when you use it.**

---

# Why SkillPay AI?

Traditional AI applications commonly use:

- Monthly subscriptions
- Credit systems
- Usage limits
- Prepaid balances

SkillPay AI uses a different model:

```text
AI Request
    ↓
Payment Required
    ↓
User Pays
    ↓
AI Response
```

This makes AI services:

- Pay-per-use
- Transparent
- Wallet-native
- Micropayment-friendly
- Easy to integrate
- Suitable for autonomous AI agents

---

# Core Features

## 1. x402 Payments

SkillPay AI uses HTTP 402 Payment Required to protect paid AI endpoints.

The server does not generate the paid AI response until the payment requirements are satisfied.

---

## 2. Algorand TestNet

All current payments run on:

```text
Algorand TestNet
```

This is intentional for development and hackathon demonstration.

---

## 3. USDC Payments

The payment asset is USDC.

Current TestNet asset ID:

```text
10458941
```

Current demo price:

```text
0.01 USDC
```

---

## 4. Pera Wallet

Users connect their Algorand wallet through the frontend.

The wallet is used to approve the payment transaction.

---

## 5. GoPlausible

GoPlausible acts as the x402 facilitator responsible for payment verification and settlement.

Current facilitator:

```text
https://facilitator.goplausible.xyz
```

---

## 6. Gemini AI

After successful payment verification, SkillPay AI sends the request to Gemini.

The generated AI response is then returned to the frontend.

---

## 7. AI History

Successful AI responses can be stored locally in the browser so users can revisit previous generated results.

---

## 8. Payment Activity

The backend can query Algorand TestNet transaction activity for the configured receiver and USDC asset.

---

## 9. SkillPay Agent

SkillPay Agent is designed to become the intelligent entry point to SkillPay AI.

Instead of manually choosing an AI service, the agent can understand the user's intent and recommend the appropriate service.

Example:

```text
User:
"I want to launch my startup."

        ↓

SkillPay Agent

        ↓

Recommended services:

Marketing Strategy
Business Ideas
Website Blueprint
Social Content
```

---

# Technology Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- React Router

## Backend

- Node.js
- Hono
- @hono/node-server

## AI

- Google Gemini
- `@google/genai`

## Blockchain

- Algorand
- Algorand TestNet
- USDC ASA

## Payments

- x402
- `@x402/core`
- `@x402/fetch`
- `@x402/hono`
- `@x402/avm`
- GoPlausible facilitator

## Wallet

- Pera Wallet
- `@txnlab/use-wallet`
- `@txnlab/use-wallet-pera`

## Deployment

Frontend:

```text
Vercel
```

Backend:

```text
Render
```

---

# System Architecture

```text
                    ┌──────────────────────┐
                    │      USER            │
                    │   Browser / Pera     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │      VERCEL          │
                    │ React + Vite         │
                    │ SkillPay Frontend    │
                    └──────────┬───────────┘
                               │
                         HTTPS API
                               │
                               ▼
                    ┌──────────────────────┐
                    │       RENDER         │
                    │ Node + Hono          │
                    │ SkillPay x402 API    │
                    └──────────┬───────────┘
                               │
                         HTTP 402
                               │
                               ▼
                    ┌──────────────────────┐
                    │     PERA WALLET      │
                    │ Payment approval     │
                    └──────────┬───────────┘
                               │
                         0.01 USDC
                               │
                               ▼
                    ┌──────────────────────┐
                    │  ALGORAND TESTNET    │
                    │      USDC            │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │     GOPLAUSIBLE      │
                    │ Verification/Settle  │
                    └──────────┬───────────┘
                               │
                         Payment valid
                               │
                               ▼
                    ┌──────────────────────┐
                    │     GEMINI AI        │
                    │ Generate response    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │        USER          │
                    │     AI Response      │
                    └──────────────────────┘
```

---

# How x402 Works

x402 allows an HTTP API to require payment before returning a resource.

SkillPay AI follows this sequence:

```text
1. Client sends request
        ↓
2. Server checks payment
        ↓
3. Server returns HTTP 402
        ↓
4. Payment requirements are provided
        ↓
5. x402 client prepares payment
        ↓
6. Pera Wallet signs transaction
        ↓
7. Payment is submitted
        ↓
8. GoPlausible verifies/settles
        ↓
9. Server accepts payment
        ↓
10. AI service runs
        ↓
11. AI response is returned
```

---

# How Payment Works

The current configuration is:

```text
Network:
Algorand TestNet

Asset:
USDC

Asset ID:
10458941

Price:
0.01 USDC

Facilitator:
GoPlausible

Receiver:
X5XEGWCKIAQFMW3W3BCKRZHDOZFOKCNUDJK4ZWBIXBAPHZZXC7SUBCAIRE
```

The receiver address is the wallet that receives the configured payment.

---

# Available AI Services

## Marketing Strategy

Endpoint:

```text
POST /api/x402/marketing
```

Input:

```json
{
  "product": "AI productivity application",
  "audience": "College students",
  "goal": "Acquire early users",
  "description": "AI platform for student productivity"
}
```

Output:

```text
AI-generated marketing strategy
```

---

## Business Ideas

Endpoint:

```text
POST /api/x402/business
```

Input:

```json
{
  "interest": "Education technology",
  "audience": "College students",
  "problem": "Students struggle to organize learning",
  "constraints": "Low-cost MVP"
}
```

Output:

```text
Five AI-generated business ideas
```

---

## Social Content

Endpoint:

```text
POST /api/x402/social
```

Input:

```json
{
  "platform": "Instagram",
  "topic": "AI productivity",
  "audience": "College students",
  "goal": "Increase engagement",
  "tone": "Professional but friendly"
}
```

Output:

```text
AI-generated social media content
```

---

## Website Blueprint

Endpoint:

```text
POST /api/x402/website
```

Input:

```json
{
  "idea": "AI study assistant",
  "audience": "University students",
  "purpose": "Help students study efficiently",
  "style": "Modern dark premium"
}
```

Output:

```text
AI-generated website blueprint
```

---

# Project Structure

```text
skillpay-ai/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── server/
│   ├── index.cjs
│   ├── index.backup.cjs
│   └── x402-server.mjs
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── Sidebar.tsx
│   │   │
│   │   ├── landing/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── AboutSkillPay.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── ServicesPreview.tsx
│   │   │   └── CareerServices.tsx
│   │   │
│   │   └── WalletConnect.tsx
│   │
│   ├── layouts/
│   │   └── DashboardLayout.tsx
│   │
│   ├── pages/
│   │   ├── Landing.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Services.tsx
│   │   ├── Payments.tsx
│   │   ├── Activity.tsx
│   │   ├── AIHistory.tsx
│   │   ├── Settings.tsx
│   │   ├── SkillPayAgent.tsx
│   │   │
│   │   ├── MarketingStrategy.tsx
│   │   │
│   │   └── services/
│   │       ├── BusinessIdeas.tsx
│   │       ├── SocialContent.tsx
│   │       └── WebsiteBlueprint.tsx
│   │
│   ├── providers/
│   │   └── WalletProvider.tsx
│   │
│   ├── services/
│   │   ├── x402Client.ts
│   │   └── aiHistory.ts
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── .env
├── .env.local
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

# Prerequisites

Before installing SkillPay AI, install:

## 1. Node.js

Install a current Node.js LTS release.

Verify:

```bash
node --version
```

and:

```bash
npm --version
```

---

## 2. Git

Verify:

```bash
git --version
```

---

## 3. Algorand Wallet

Install Pera Wallet and configure an Algorand TestNet account.

The wallet must have enough TestNet assets for the demo.

---

## 4. Gemini API Key

SkillPay AI requires a Gemini API key for AI generation.

Create/get your key through Google's Gemini developer tooling.

Never commit the key to GitHub.

---

# Installation

Clone the repository:

```bash
git clone https://github.com/mahithaamyleshkumar/skillpay-ai.git
```

Enter the project:

```bash
cd skillpay-ai
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

There are two different environments.

## Frontend

Create:

```text
.env.local
```

Add:

```env
VITE_API_BASE_URL=http://localhost:4021
```

For production:

```env
VITE_API_BASE_URL=https://skillpay-ai-api.onrender.com
```

---

# Backend Environment Variables

Create:

```text
.env
```

Add:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

SKILLPAY_RECEIVER_ADDRESS=YOUR_ALGORAND_RECEIVER_ADDRESS

ALGORAND_NETWORK=TestNet

USDC_ASSET_ID=10458941

MARKETING_PRICE_USDC=0.01

FACILITATOR_URL=https://facilitator.goplausible.xyz

FRONTEND_ORIGIN=http://localhost:5173
```

For production:

```env
FRONTEND_ORIGIN=https://YOUR-VERCEL-DOMAIN.vercel.app
```

---

# Important Security Rule

Never commit:

```text
.env
.env.local
```

to GitHub.

The repository already ignores these files through `.gitignore`.

Never expose:

```text
GEMINI_API_KEY
```

in frontend code.

The Gemini key belongs on the backend only.

---

# Running the Project Locally

The project has separate frontend and backend processes.

You need two terminals.

---

## Terminal 1 — Backend

Run:

```bash
npm run x402
```

The backend will start on:

```text
http://localhost:4021
```

Health endpoint:

```text
http://localhost:4021/health
```

---

## Terminal 2 — Frontend

Run:

```bash
npm run dev
```

Vite will provide a local URL, normally:

```text
http://localhost:5173
```

Open that URL in your browser.

---

# Verify Backend

Open:

```text
http://localhost:4021/health
```

A successful response should contain:

```json
{
  "success": true,
  "service": "SkillPay AI x402",
  "network": "Algorand TestNet",
  "paymentAsset": "USDC",
  "assetId": "10458941",
  "price": "0.01"
}
```

---

# Testing the Backend from PowerShell

Windows PowerShell:

```powershell
(Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:4021/health").Content
```

Expected:

```json
{
  "success": true
}
```

---

# Testing the Production Backend

Production backend:

```text
https://skillpay-ai-api.onrender.com
```

Health:

```text
https://skillpay-ai-api.onrender.com/health
```

The root `/` endpoint may return:

```text
404 Not Found
```

This is normal if the root route is not defined.

Use:

```text
/health
```

to verify the API.

---

# API Endpoints

## Health

```http
GET /health
```

Purpose:

```text
Check whether the backend is online.
```

---

## Marketing

```http
POST /api/x402/marketing
```

Requires x402 payment.

---

## Business

```http
POST /api/x402/business
```

Requires x402 payment.

---

## Social

```http
POST /api/x402/social
```

Requires x402 payment.

---

## Website

```http
POST /api/x402/website
```

Requires x402 payment.

---

## Activity

```http
GET /api/activity
```

Returns relevant Algorand TestNet USDC activity for the configured receiver.

---

# Important x402 Behavior

A paid endpoint should not be treated like a normal API endpoint.

For example:

```text
POST /api/x402/marketing
```

without payment can result in:

```text
HTTP 402 Payment Required
```

This is expected.

The x402 client handles the payment challenge.

The browser then connects the user's wallet and obtains payment authorization.

---

# Production Deployment

SkillPay AI uses two deployment platforms.

## Frontend

```text
Vercel
```

## Backend

```text
Render
```

---

# Backend Deployment — Render

Create a Render Web Service using the GitHub repository.

Repository:

```text
https://github.com/mahithaamyleshkumar/skillpay-ai
```

Branch:

```text
main
```

Build command:

```bash
npm install
```

Start command:

```bash
npm run x402
```

Root directory:

```text
.
```

---

# Render Environment Variables

Add:

```text
GEMINI_API_KEY
SKILLPAY_RECEIVER_ADDRESS
ALGORAND_NETWORK
USDC_ASSET_ID
MARKETING_PRICE_USDC
FACILITATOR_URL
FRONTEND_ORIGIN
```

Current production backend:

```text
https://skillpay-ai-api.onrender.com
```

---

# Frontend Deployment — Vercel

Import the GitHub repository into Vercel.

Framework:

```text
Vite
```

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

Install command:

```bash
npm install
```

---

# Vercel Environment Variable

Add:

```text
VITE_API_BASE_URL
```

Production value:

```text
https://skillpay-ai-api.onrender.com
```

After changing environment variables, create a new deployment.

---

# CORS Configuration

The backend uses:

```text
FRONTEND_ORIGIN
```

This must match the deployed frontend.

Example:

```env
FRONTEND_ORIGIN=https://skillpay-ai.vercel.app
```

Do not include the trailing `/`.

---

# Production Architecture

```text
Vercel
https://your-frontend.vercel.app
        │
        │ HTTPS
        ▼
Render
https://skillpay-ai-api.onrender.com
        │
        ▼
x402
        │
        ▼
GoPlausible
        │
        ▼
Algorand TestNet
        │
        ▼
USDC
        │
        ▼
Gemini
```

---

# Building the Project

Run:

```bash
npm run build
```

The production frontend will be generated inside:

```text
dist/
```

A successful build ends with:

```text
✓ built
```

Large JavaScript chunk warnings are not necessarily build failures.

---

# Available npm Commands

## Start frontend development server

```bash
npm run dev
```

## Build frontend

```bash
npm run build
```

## Preview production frontend

```bash
npm run preview
```

## Start x402 backend

```bash
npm run x402
```

## Start the additional Node server

```bash
npm run server
```

## Run ESLint

```bash
npm run lint
```

---

# Payment Configuration

Current hackathon configuration:

```text
Network:
Algorand TestNet

Asset:
USDC

Asset ID:
10458941

Price:
0.01 USDC

Facilitator:
GoPlausible

Receiver:
X5XEGWCKIAQFMW3W3B3BCKRZHDOZFOKCNUDJK4ZWBIXBAPHZZXC7SUBCAIRE
```

Always verify the receiver address and asset ID in your own environment before making payments.

---

# Security

Never commit secrets.

Do not commit:

```text
.env
.env.local
```

Never put this in React/Vite frontend code:

```text
GEMINI_API_KEY
```

Frontend environment variables beginning with:

```text
VITE_
```

are exposed to the browser.

Therefore:

```text
VITE_API_BASE_URL
```

is safe to expose because it is only the API URL.

A Gemini secret is not safe to expose.

---

# Troubleshooting

## Backend gives 404 on `/`

Use:

```text
/health
```

instead.

Example:

```text
https://skillpay-ai-api.onrender.com/health
```

---

## Frontend cannot connect to backend

Check:

```env
VITE_API_BASE_URL=https://skillpay-ai-api.onrender.com
```

Then rebuild/redeploy the frontend.

---

## CORS error

Check Render:

```text
FRONTEND_ORIGIN
```

It must exactly match the Vercel domain.

Example:

```text
https://your-project.vercel.app
```

No trailing slash.

---

## Gemini error

Check:

```text
GEMINI_API_KEY
```

on the backend.

Never put it in the frontend.

---

## Payment does not start

Check:

1. Pera Wallet is connected.
2. Correct Algorand TestNet account is selected.
3. Account has required TestNet USDC.
4. Account has enough ALGO for transaction fees.
5. Backend `/health` works.
6. `VITE_API_BASE_URL` points to the live backend.
7. GoPlausible facilitator is configured.
8. USDC asset ID is `10458941`.

---

## HTTP 402 appears

For paid endpoints, HTTP 402 is expected before payment.

The flow is:

```text
402
 ↓
Payment requirements
 ↓
Wallet payment
 ↓
Settlement
 ↓
AI response
```

Do not treat the initial 402 as automatically meaning the application is broken.

---

# Development Workflow

After making changes:

```bash
git status
```

Then:

```bash
git add .
```

Commit:

```bash
git commit -m "Describe your changes"
```

Push:

```bash
git push origin main
```

Vercel and Render can then deploy the updated GitHub commit.

---

# Complete User Flow

A normal SkillPay AI user follows:

```text
1. Open SkillPay AI
        ↓
2. Explore AI services
        ↓
3. Connect Pera Wallet
        ↓
4. Choose an AI service
        ↓
5. Enter required information
        ↓
6. Click Generate
        ↓
7. Server returns HTTP 402
        ↓
8. Payment requirements are displayed
        ↓
9. User approves 0.01 USDC payment
        ↓
10. Algorand TestNet transaction
        ↓
11. GoPlausible verifies/settles payment
        ↓
12. Server accepts payment
        ↓
13. Gemini generates AI output
        ↓
14. User receives result
        ↓
15. Result can be stored in AI History
```

---

# Why This Architecture Matters

SkillPay AI separates:

```text
Application Logic
```

from:

```text
Payment Logic
```

The AI service does not need to implement a custom payment UI.

Instead:

```text
HTTP API
+
x402
+
Algorand
+
USDC
```

creates a reusable pay-per-use infrastructure.

This architecture can eventually support:

- AI agents
- API marketplaces
- autonomous payments
- machine-to-machine payments
- pay-per-call APIs
- AI tool ecosystems
- decentralized service marketplaces

---

# Future Improvements

Potential future versions can add:

## Bazaar Discovery

Make SkillPay AI services discoverable through an AI/service marketplace.

---

## Payment Proof

Display:

```text
Payment Verified ✓

Amount:
0.01 USDC

Network:
Algorand TestNet

Transaction:
<transaction-id>

Settlement:
GoPlausible ✓
```

---

## Autonomous SkillPay Agent

Allow an AI agent to:

```text
Understand user request
        ↓
Choose the correct service
        ↓
Explain the price
        ↓
Request wallet approval
        ↓
Pay through x402
        ↓
Receive AI result
```

---

## More AI Services

Possible services:

- Resume analysis
- Interview preparation
- Data analysis
- Code review
- Document summarization
- Market research
- SEO analysis
- Financial planning
- Study planning

---

# Hackathon Demo

For a strong live demonstration:

```text
1. Open SkillPay AI
        ↓
2. Show the premium landing page
        ↓
3. Open Dashboard
        ↓
4. Connect Pera Wallet
        ↓
5. Select Marketing Strategy
        ↓
6. Enter a real example
        ↓
7. Click Generate
        ↓
8. Show HTTP 402/payment requirement
        ↓
9. Approve 0.01 USDC
        ↓
10. Show Algorand transaction
        ↓
11. Show GoPlausible settlement
        ↓
12. Show AI response
        ↓
13. Open Payment Activity
        ↓
14. Show AI History
```

The key message to judges:

> **SkillPay AI turns AI services into pay-per-use APIs using HTTP-native x402 payments on Algorand. Users don't buy subscriptions or credits — they pay only when an AI service is actually used.**

---

# Current Production Deployment

Frontend:

```text
Vercel
```

Backend:

```text
https://skillpay-ai-api.onrender.com
```

Backend health:

```text
https://skillpay-ai-api.onrender.com/health
```

Network:

```text
Algorand TestNet
```

Payment:

```text
0.01 USDC
```

Facilitator:

```text
GoPlausible
```

---

# License

This project is currently intended as a hackathon/prototype project.

Add an appropriate open-source license before distributing it publicly as a reusable software project.
