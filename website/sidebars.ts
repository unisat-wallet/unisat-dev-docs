import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Main sidebar for the documentation
  docsSidebar: [
    {
      type: "doc",
      id: "home",
      label: "Home",
    },
    {
      type: "category",
      label: "Open API",
      items: [
        "open-api/intro",
        {
          type: "link",
          label: "Open API Swagger",
          href: "https://open-api.unisat.io/",
        },
        {
          type: "category",
          label: "All Open API Endpoints",
          items: [
            "open-api/blockchain-indexer",
            "open-api/inscription-indexer",
            "open-api/brc20-indexer",
            "open-api/runes-indexer",
            "open-api/alkanes-indexer",
            "open-api/inscribe",
            "open-api/inscribe-v5",
            "open-api/brc20-marketplace",
            "open-api/runes-marketplace",
            "open-api/alkanes-marketplace",
            "open-api/collection-marketplace",
            "open-api/domain-marketplace",
            "open-api/brc20-swap",
            "open-api/fractal",
            "open-api/cat20-dex",
            "open-api/collection-indexer",
          ],
        },

        {
          type: "category",
          label: "BTC And Assets",
          items: [
            "open-api/btc-and-protocol-assets",
            "open-api/btc-balance-utxo",
            "open-api/utxo-lock-unlock",
            "open-api/runes-balance-utxo",
            "open-api/alkanes-balance-utxo",
          ],
        },
        {
          type: "category",
          label: "BRC-20 Guides",
          items: [
            "open-api/bitcoin-brc20-validity-rules",
            "open-api/fractal-brc20-validity-rules",
            "open-api/brc20-balance-and-transfer",
            "open-api/brc20-4byte-guide",
            "open-api/brc20-5byte-guide",
            "open-api/brc20-6byte-guide",
          ],
        },
        {
          type: "category",
          label: "Inscribe API Guides",
          items: [
            "open-api/inscribe-v5-migration",
            "open-api/inscribe-v5-fee-guide",
            "open-api/multi-protocol-mint-guide",
            "open-api/inscribe-guide",
            "open-api/inscribe-faq",
            "open-api/btc-inscribe-fee-rules",
            "open-api/fractal-openapi-inscribe-fee-rules",
            "open-api/fractal-openapi-inscribe-fee-rules-standard",
          ],
        },

        {
          type: "category",
          label: "Release Notes",
          items: [
            { type: "doc", id: "open-api/CHANGELOG", label: "Changelog" },
            "open-api/release-notes/2026-01-13-brc20-phrase2-upgrade",
            "open-api/release-notes/2025-11-28-btc-v29-upgrade",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Open API CLI & MCP",
      link: {
        type: "doc",
        id: "open-api/openapi-cli",
      },
      items: [
        {
          type: "doc",
          id: "open-api/what-can-it-do",
          label: "What Can It Do",
        },
        {
          type: "doc",
          id: "open-api/how-to-use-unisat-cli-mcp",
          label: "Two Ways to Use It",
        },
      ],
    },
    {
      type: "category",
      label: "Plans and Pricing",
      items: [
        {
          type: "doc",
          id: "developer-support/plans",
          label: "Open API Base Plans",
        },
        {
          type: "doc",
          id: "open-api/openapi-cli-pricing-plans",
          label: "CLI & MCP Plans",
        },
      ],
    },
    {
      type: "category",
      label: "UniSat Wallet",
      items: [
        "wallet-api/intro",
        {
          type: "category",
          label: "dApp Integration",
          items: [
            "wallet-api/connect-extension",
            "wallet-api/mobile-integration",
            "wallet-api/browser-detection",
            "wallet-api/address-types",
            "wallet-api/access-accounts",
            "wallet-api/manage-assets",
            "wallet-api/manage-networks",
            "wallet-api/derive-context-hash",
            "wallet-api/sign-message",
            "wallet-api/sign-transaction",
          ],
        },
        {
          type: "category",
          label: "RGB (Experimental)",
          items: [
            "wallet-api/rgb",
            "wallet-api/rgb-instant-swap",
            "wallet-api/webrgb",
            "wallet-api/rgb-swap-backend",
            "wallet-api/rgb-swap-p2p",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Developer Support",
      items: [
        "developer-support/how-to-acquire-a-unisat-api-key",
        "developer-support/api-key-errors",
        "developer-support/enable-two-factor-authentication",
      ],
    },
    "developer-support/faq",
    "developer-support/api-terms-of-use",
    "developer-support/developer-service-legal-disclaimer",
  ],
};

export default sidebars;
