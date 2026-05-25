
require('dotenv').config();
const { simulateUserVerification } = require('./user');
const { generateProof } = require('./zkp');
const { verifyWithAgent } = require('./agent');

async function main() {
    console.log('🛡️ Starting AI-ZK Identity Protocol...');
    console.log('🤖 Agent (Claude Sonnet 4) initialized for privacy-preserving verification.\n');
    
    // Simulate user attempting to prove they are 18+ without revealing birthdate
    simulateUserVerification(async (userClaim) => {
        console.log(`👤 User claims: ${userClaim.statement}`);
        console.log('🔐 Generating Zero-Knowledge Proof locally (off-chain)...');
        
        const zkp = await generateProof(userClaim.secretData);
        console.log('✅ ZKP Generated successfully. No PII revealed.');
        
        console.log('🧠 AI Agent analyzing proof validity and contextual risk...');
        const agentDecision = await verifyWithAgent(zkp, userClaim.context);
        
        if (agentDecision.approved) {
            console.log(`🟢 Verification APPROVED. Confidence: ${agentDecision.confidence}%`);
            console.log('⛓️  Minting Soulbound Token (SBT) representing verified status to user wallet.\n');
        } else {
            console.log(`🔴 Verification REJECTED. Reason: ${agentDecision.reason}\n`);
        }
    });
}

main().catch(console.error);
