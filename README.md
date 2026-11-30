# NADSEND

NADSEND is currently two separate things:
1. A multilingual informational estimator for international currency amounts.
2. An early-stage ERC-20 token codebase, not yet deployed to any blockchain.

## Website

The static website is hosted at https://naddsalim.github.io/Xnova/ and supports English, French, Arabic, Hindi, German and Dutch. It estimates indicative reference exchange rates; it does not execute payments or transfers.

## Token project status

- Token name: NADSEND
- Proposed symbol: NAD (symbol availability and possible confusion with existing assets must be checked before public launch)
- Fixed initial supply: 100,000,000 tokens
- Decimals: 18
- Minting: all tokens are minted once to the deploying wallet at deployment
- Owner privileges: none
- Transfer tax / blacklist: none
- Contract source: `contracts/NadsendToken.sol`
- Current deployment target: BNB Smart Chain testnet only

**Important:** The token has NOT been deployed to mainnet, has no verified live contract address, no market price, no liquidity and no guaranteed buyers or returns. A token contract does not create demand or profit by itself. Do not advertise it as an investment or promise returns.

## Build and test

Requires Node.js 20 or later.

```bash
npm install
npm test
npm run compile
```

GitHub Actions runs the automated token tests when token-related files change. These checks are a starting point, not an independent security audit.

## Testnet deployment

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` on your own computer.
3. Create a separate test wallet and set its private key in your local `.env`.
4. Fund that test wallet with BNB testnet tokens from an official testnet faucet.
5. Run `npm run deploy:testnet`.

The deployment script deliberately refuses networks other than BNB Smart Chain testnet (chain ID 97). It does not deploy to mainnet.

**Never send a private key, seed phrase or recovery phrase to anyone, including project collaborators or support. Never commit `.env` to GitHub.**

## Mainnet launch gates

A mainnet launch is not authorised or prepared by this repository. Before any real launch, the project needs:
- Independent smart-contract security review and remediation.
- A legal assessment for the target countries, including French/EU crypto-asset rules and any applicable authorisation/notification requirements.
- A reviewed token allocation, disclosures, governance and operational plan.
- A documented deployment procedure using a secure wallet and independently checked contract address.
- A transparent liquidity and market plan; exchange listing is not automatic.

Mainnet network fees vary with network conditions and token price. A deployment below €1 cannot be guaranteed. No funds should be spent unless the exact fee is checked at the time and the wallet owner explicitly approves the transaction.

## Money-transfer service limitations

The NADSEND website is only an estimator. It does not create accounts, verify identities, connect bank accounts, accept cards, receive, hold, exchange or send money, or execute transfers. A real money-transfer service would require appropriately authorised providers/partners and a full review of French/EU financial, AML/CFT, consumer-protection, data-protection and operational requirements.

## Privacy and legal status

The website prototype stores language preference and recent estimates in browser local storage. Before a commercial public launch, complete publisher identity, business address, contact details, hosting details and other mandatory legal notices, and obtain an appropriate legal review.
