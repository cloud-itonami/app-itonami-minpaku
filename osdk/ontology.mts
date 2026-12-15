import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-minpaku under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMinpakuListing = defineObject({
  apiName: "MinpakuListing",
  displayName: "Minpaku Listing",
  pluralDisplayName: "Minpaku Listings",
  description: "A short-term rental property listing registered as an AT Protocol PDS record.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    title: str(),
    address: str(),
    nightlyRateUsdc: dbl(),
    maxGuests: int(),
    isActive: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuBooking = defineObject({
  apiName: "MinpakuBooking",
  displayName: "Minpaku Booking",
  pluralDisplayName: "Minpaku Bookings",
  description: "A booking record linking a guest to a listing for a specific date range.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    guestDid: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    totalAmountUsdc: dbl(),
    status: str(),
    listingId: str(),
    guestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuSettlement = defineObject({
  apiName: "MinpakuSettlement",
  displayName: "Minpaku Settlement",
  pluralDisplayName: "Minpaku Settlements",
  description: "An on-chain USDC payment settlement for a booking on Base L2.",
  primaryKeyPropertyApiName: "settlementId",
  titlePropertyApiName: "settlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    settlementId: str(),
    txHash: str(),
    amountUsdc: dbl(),
    chainId: int(),
    settledAt: ts(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuTithe = defineObject({
  apiName: "MinpakuTithe",
  displayName: "Minpaku Tithe",
  pluralDisplayName: "Minpaku Tithes",
  description: "A tithe (tithe) distribution record derived from booking revenue.",
  primaryKeyPropertyApiName: "titheId",
  titlePropertyApiName: "titheId",
  implementsInterfaces: interfaceMapping,
  properties: {
    titheId: str(),
    titheRateBps: int(),
    titheAmountUsdc: dbl(),
    recipientAddress: str(),
    isDistributed: bool(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuOperator = defineObject({
  apiName: "MinpakuOperator",
  displayName: "Minpaku Operator",
  pluralDisplayName: "Minpaku Operators",
  description: "An operator entity that manages listings and bookings within the minpaku platform.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    walletAddress: str(),
    verified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuGuest = defineObject({
  apiName: "MinpakuGuest",
  displayName: "Minpaku Guest",
  pluralDisplayName: "Minpaku Guests",
  description: "A guest entity identified by DID who makes bookings on the platform.",
  primaryKeyPropertyApiName: "guestId",
  titlePropertyApiName: "guestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    guestId: str(),
    did: str(),
    displayName: str(),
    totalBookings: int(),
    firstBookingAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasBookings = defineLink({
  apiName: "listingHasBookings",
  one: {
    object: objMinpakuListing,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuBooking,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkBookingHasSettlement = defineLink({
  apiName: "bookingHasSettlement",
  one: {
    object: objMinpakuBooking,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuSettlement,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkBookingGeneratesTithe = defineLink({
  apiName: "bookingGeneratesTithe",
  one: {
    object: objMinpakuBooking,
    metadata: {
      apiName: "titheRecords",
      displayName: "titheRecords",
      pluralDisplayName: "titheRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuTithe,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkOperatorManagesListing = defineLink({
  apiName: "operatorManagesListing",
  one: {
    object: objMinpakuOperator,
    metadata: {
      apiName: "managedListings",
      displayName: "managedListings",
      pluralDisplayName: "managedListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuListing,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkGuestMakesBooking = defineLink({
  apiName: "guestMakesBooking",
  one: {
    object: objMinpakuGuest,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuBooking,
    metadata: {
      apiName: "guest",
      displayName: "guest",
      pluralDisplayName: "guest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "guestId",
});

export const actionRegisterMinpakuListing = defineCreateObjectAction({
  objectType: objMinpakuListing,
  apiName: "register-minpaku-listing",
  displayName: "Register Minpaku Listing",
  description: "Register a new short-term rental property listing as an AT Protocol PDS record.",
  status: "active",
  parameterConfiguration: {
    listingId: reqStr(),
    title: reqStr(),
    address: reqStr(),
    nightlyRateUsdc: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateMinpakuBooking = defineCreateObjectAction({
  objectType: objMinpakuBooking,
  apiName: "create-minpaku-booking",
  displayName: "Create Minpaku Booking",
  description: "Create a new booking for a guest against an active listing.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    guestDid: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleMinpakuBooking = defineCreateObjectAction({
  objectType: objMinpakuSettlement,
  apiName: "settle-minpaku-booking",
  displayName: "Settle Minpaku Booking",
  description: "Execute an on-chain USDC payment settlement for a confirmed booking on Base L2.",
  status: "active",
  parameterConfiguration: {
    settlementId: reqStr(),
    txHash: reqStr(),
    amountUsdc: reqDbl(),
    chainId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDistributeMinpakuTithe = defineCreateObjectAction({
  objectType: objMinpakuTithe,
  apiName: "distribute-minpaku-tithe",
  displayName: "Distribute Minpaku Tithe",
  description: "Distribute a calculated tithe amount from booking revenue to the designated recipient.",
  status: "active",
  parameterConfiguration: {
    titheId: reqStr(),
    titheRateBps: reqInt(),
    titheAmountUsdc: reqDbl(),
    recipientAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMinpakuOperator = defineCreateObjectAction({
  objectType: objMinpakuOperator,
  apiName: "verify-minpaku-operator",
  displayName: "Verify Minpaku Operator",
  description: "Verify the identity and wallet binding of a platform operator.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    displayName: reqStr(),
    walletAddress: reqStr(),
    verified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
