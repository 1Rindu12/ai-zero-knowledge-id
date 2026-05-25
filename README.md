# AI-Powered Zero-Knowledge Identity Verification Protocol 🛡️

An autonomous identity verification system built using Claude Code and Claude Sonnet 4 models. This protocol allows users to prove claims (e.g., "Over 18", "Accredited Investor") without revealing personally identifiable information (PII).

## Architecture
- **ZKP Engine**: Generates zk-SNARK proofs on the client side so sensitive data never leaves the user's device.
- **Claude Sonnet 4 Verification Agent**: Analyzes the mathematical validity of the proof while cross-referencing contextual data (IP, device fingerprint) to prevent Sybil attacks and deepfakes.
- **Soulbound Token (SBT) Issuer**: Automatically mints non-transferable SBTs to the user's wallet upon successful verification, acting as an on-chain passport.

## Features
- 🔐 Absolute privacy via Zero-Knowledge Proofs
- 🧠 AI-driven Sybil resistance and anomaly detection
- ⛓️ Seamless Web3 integration via Soulbound Tokens
- ⚡ Real-time, automated verification flow

## Setup
```bash
npm install
npm start
```

## Built for Xiaomi MiMo 100T Creator Program
