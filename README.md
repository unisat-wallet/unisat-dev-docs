# Developer Resources

Welcome to the UniSat developer resource hub. Here you will find all the essential API specifications, wallet integration guides, and tools to help you build and integrate with UniSat Wallet and related services.

## Available API Documentation

Use Node.js 22 or later and install dependencies with `yarn install --frozen-lockfile`.
Run `npm start` to preview the documentation or `npm run build` to generate
the production site in `build/`. Both commands prepare the Docusaurus inputs
in `.generated/`. Build the container from the repository root with
`docker build -t unisat-dev-docs .`.

Maintain REST API definitions in `specs/openapi/`. Register new modules in the
`modules` list in `tools/build-config.yaml`. Use `x-sidebar-label` for the page
title and sidebar label, and `x-doc-notes` for additional Markdown. Set
`deprecated: true` to hide the operation from **All Open API Endpoints**.

Maintain sidebar labels, order, and nested groups in `docs/sidebars.yaml`.
An entry with `type: api` and `module: inscription-indexer` expands into the
generated API overview and endpoints; its `label` controls the sidebar name.
Reorder entries or wrap them in `type: category` entries with `items` to group
them. Optional `items` on an API entry can arrange its endpoints using full
document IDs. `tools/build-config.yaml` registers Swagger modules; its order
does not control the sidebar. Navigation changes take effect on the next
`npm start` or `npm run build`.

Edit Wallet API Markdown directly in `specs/wallet-api/`. Edit guides and release notes in `docs/open-api/`, and support pages in `docs/developer-support/`.

Keep CLI guide images and videos in `docs/open-api/assets/cli/` and API
reference illustrations in `specs/openapi/assets/`. The build publishes them
under `/examples/openapi-cli/` and `/img/note-source/` respectively.
Use `static/` for site-wide files such as the logo, favicon, and hosting settings.

Start with the [Open API guide](docs/open-api/intro.md) or the
[interactive Swagger UI](https://open-api.unisat.io/). For terminal and
AI workflows, see the [UniSat AI Kit guide](docs/open-api/openapi-cli.md).

The site publishes [the complete Swagger YAML](https://api-docs.unisat.io/swagger/swagger.yaml),
[its legacy URL](https://api-docs.unisat.io/swagger/openapi-swagger.yaml), and
[the manifest](https://api-docs.unisat.io/swagger/manifest.json), which lists
the individual YAML files and their SHA-256 hashes.

**Recommended Reading:** [BTC Assets and Other Protocol Assets Overview](docs/open-api/btc-and-protocol-assets.md)

### Blockchain Indexing API

| API Category      | Description                                     | Documentation Link                                                                |
| ----------------- | ----------------------------------------------- | --------------------------------------------------------------------------------- |
| Blockchain Level  | Core blockchain and transaction indexing        | [`blockchain-indexer.md`](https://api-docs.unisat.io/docs/open-api/blockchain-indexer)   |
| Inscription Level | Indexing of inscriptions                        | [`inscription-indexer.md`](https://api-docs.unisat.io/docs/open-api/inscription-indexer) |
| BRC20             | Indexing and data for BRC20 tokens              | [`brc20-indexer.md`](https://api-docs.unisat.io/docs/open-api/brc20-indexer)             |
| Runes             | Indexing for Runes tokens                       | [`runes-indexer.md`](https://api-docs.unisat.io/docs/open-api/runes-indexer)             |
| Alkanes           | Developer-friendly API built on Alkanes indexer | [`alkanes-indexer.md`](https://api-docs.unisat.io/docs/open-api/alkanes-indexer)         |
| Collection        | NFT collections indexing                        | [`collection-indexer.md`](https://api-docs.unisat.io/docs/open-api/collection-indexer)   |

### UniSat Services API

| API Category           | Description                         | Documentation Link                                                                      |
| ---------------------- | ----------------------------------- | --------------------------------------------------------------------------------------- |
| UniSat Inscribe        | Inscription creation and management | [`inscribe.md`](https://api-docs.unisat.io/docs/open-api/inscribe)                             |
| BRC20 Marketplace      | BRC20 marketplace                   | [`brc20-marketplace.md`](https://api-docs.unisat.io/docs/open-api/brc20-marketplace)           |
| Runes Marketplace      | Runes marketplace                   | [`runes-marketplace.md`](https://api-docs.unisat.io/docs/open-api/runes-marketplace)           |
| Alkanes Marketplace    | Alkanes marketplace                 | [`alkanes-marketplace.md`](https://api-docs.unisat.io/docs/open-api/alkanes-marketplace)       |
| Collection Marketplace | Ordinals Collection marketplace     | [`collection-marketplace.md`](https://api-docs.unisat.io/docs/open-api/collection-marketplace) |
| Domain Marketplace     | Ordinals Domain marketplace         | [`domain-marketplace.md`](https://api-docs.unisat.io/docs/open-api/domain-marketplace)         |

### Fractal Bitcoin Specific API

| API Category | Description                             | Documentation Link                                              |
| ------------ | --------------------------------------- | --------------------------------------------------------------- |
| Fractal      | Fractal network related APIs            | [`fractal.md`](https://api-docs.unisat.io/docs/open-api/fractal)       |
| BRC20 Swap   | Swap functionality for BRC20 tokens     | [`brc20-swap.md`](https://api-docs.unisat.io/docs/open-api/brc20-swap) |

### 🔧 Wallet dApp Integration

Comprehensive documentation for integrating with UniSat Wallet:

See the [Wallet dApp Integration guide](specs/wallet-api/intro.md).

### ⚠️ Error Codes

See [Open API Errors](docs/developer-support/api-key-errors.mdx) for gateway error codes
and troubleshooting.
