export const REPO_FULL_NAME = "cloud-itonami/app-itonami-minpaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-minpaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.minpakushorttermrental" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMinpaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Minpaku Short-Term Rental Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for short-term rental (minpaku) property listings, bookings, on-chain USDC payments, and tithe settlements on Base L2." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/minpaku-short-term-rental-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MinpakuListing": "listingId",
  "MinpakuBooking": "bookingId",
  "MinpakuSettlement": "settlementId",
  "MinpakuTithe": "titheId",
  "MinpakuOperator": "operatorId",
  "MinpakuGuest": "guestId"
} as const;
export const ACTION_BINDINGS = {
  "register-minpaku-listing": {
    "objectType": "MinpakuListing",
    "primaryKey": "listingId"
  },
  "create-minpaku-booking": {
    "objectType": "MinpakuBooking",
    "primaryKey": "bookingId"
  },
  "settle-minpaku-booking": {
    "objectType": "MinpakuSettlement",
    "primaryKey": "settlementId"
  },
  "distribute-minpaku-tithe": {
    "objectType": "MinpakuTithe",
    "primaryKey": "titheId"
  },
  "verify-minpaku-operator": {
    "objectType": "MinpakuOperator",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
