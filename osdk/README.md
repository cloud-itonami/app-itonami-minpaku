<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-minpaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-minpaku-v1`
- **Display Name**: Minpaku Short-Term Rental Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `minpakuShortTermRentalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `minpakuShortTermRentalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MinpakuListing` (PK: `listingId`) — A short-term rental property registered as an AT Protocol PDS record, representing the physical accommodation available for booking.
- `MinpakuBooking` (PK: `bookingId`) — A reservation record linking a guest to a listing for a specific date range, stored as an AT Protocol PDS record.
- `MinpakuGuest` (PK: `guestId`) — A guest identity record associated with bookings, representing the person who reserves and occupies the rental property.
- `MinpakuOperator` (PK: `operatorId`) — The licensed operator entity responsible for managing listings and ensuring regulatory compliance for short-term rental.
- `MinpakuSettlement` (PK: `settlementId`) — An on-chain USDC payment settlement record for a completed booking, executed on Base L2.
- `MinpakuTithe` (PK: `titheId`) — A tithe distribution record representing a percentage of settlement revenue allocated to the governing organization.
