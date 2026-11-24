# Changelog

## 2026-12-09

### Inscription Events API Changed

`GET /v1/indexer/inscription/events`

**Effective:** 2026-12-16 at 08:00 UTC (16:00 UTC+8).

#### Parameter changes

- **Block range:** Each request must query exactly one height. Set `start` to a value greater than 0 and `end` to `start + 1`. Requests with `end=0` or a range spanning multiple heights are not accepted. For example, query block 979242 with `start=979242&end=979243`.
- **Mempool events:** Query these separately using the configured mempool height as `start` and that height plus 1 as `end`. For the default mempool height, use `start=4194303&end=4194304`.

#### Response changes

- `contentBody` will no longer be returned. To retrieve inscription content, use `GET /v1/indexer/inscription/content/{inscriptionId}`.

## 2025-01-13

**Network:** Fractal

### Added

- Added new InSwap APIs for enhanced swap routing and status query  
  (commit: 40af9d835c8007c9eb2ee315ade05d71c4eb073c)
