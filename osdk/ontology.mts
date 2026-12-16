import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMinpakuListing = defineObject({
  apiName: "MinpakuListing",
  displayName: "Minpaku Listing",
  pluralDisplayName: "Minpaku Listings",
  description: "A short-term rental property registered as an AT Protocol PDS record, representing the physical accommodation available for booking.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    title: str(),
    address: str(),
    nightlyRateUsdc: dbl(),
    maxGuests: int(),
    isAvailable: bool(),
    registeredAt: ts(),
    operatorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuBooking = defineObject({
  apiName: "MinpakuBooking",
  displayName: "Minpaku Booking",
  pluralDisplayName: "Minpaku Bookings",
  description: "A reservation record linking a guest to a listing for a specific date range, stored as an AT Protocol PDS record.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    totalAmountUsdc: dbl(),
    status: str(),
    listingId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuGuest = defineObject({
  apiName: "MinpakuGuest",
  displayName: "Minpaku Guest",
  pluralDisplayName: "Minpaku Guests",
  description: "A guest identity record associated with bookings, representing the person who reserves and occupies the rental property.",
  primaryKeyPropertyApiName: "guestId",
  titlePropertyApiName: "guestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    guestId: str(),
    displayName: str(),
    walletAddress: str(),
    identityVerified: bool(),
    registeredAt: ts(),
    bookingId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuOperator = defineObject({
  apiName: "MinpakuOperator",
  displayName: "Minpaku Operator",
  pluralDisplayName: "Minpaku Operators",
  description: "The licensed operator entity responsible for managing listings and ensuring regulatory compliance for short-term rental.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    licenseNumber: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuSettlement = defineObject({
  apiName: "MinpakuSettlement",
  displayName: "Minpaku Settlement",
  pluralDisplayName: "Minpaku Settlements",
  description: "An on-chain USDC payment settlement record for a completed booking, executed on Base L2.",
  primaryKeyPropertyApiName: "settlementId",
  titlePropertyApiName: "settlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    settlementId: str(),
    txHash: str(),
    amountUsdc: dbl(),
    settledAt: ts(),
    isFinalized: bool(),
    bookingId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinpakuTithe = defineObject({
  apiName: "MinpakuTithe",
  displayName: "Minpaku Tithe",
  pluralDisplayName: "Minpaku Tithes",
  description: "A tithe distribution record representing a percentage of settlement revenue allocated to the governing organization.",
  primaryKeyPropertyApiName: "titheId",
  titlePropertyApiName: "titheId",
  implementsInterfaces: interfaceMapping,
  properties: {
    titheId: str(),
    titheRate: dbl(),
    titheAmountUsdc: dbl(),
    distributedAt: ts(),
    isDistributed: bool(),
    settlementId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkBookingHasGuest = defineLink({
  apiName: "bookingHasGuest",
  one: {
    object: objMinpakuBooking,
    metadata: {
      apiName: "guests",
      displayName: "guests",
      pluralDisplayName: "guests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuGuest,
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

export const linkSettlementGeneratesTithe = defineLink({
  apiName: "settlementGeneratesTithe",
  one: {
    object: objMinpakuSettlement,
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
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "settlementId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "minpakuShortTermRentalToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "minpakuShortTermRentalGovernedRecords",
      displayName: "minpakuShortTermRentalGovernedRecords",
      pluralDisplayName: "minpakuShortTermRentalGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "minpakuShortTermRentalToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "minpakuShortTermRentalDomainItems",
      displayName: "minpakuShortTermRentalDomainItems",
      pluralDisplayName: "minpakuShortTermRentalDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMinpakuListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMinpakuListing = defineCreateObjectAction({
  objectType: objMinpakuListing,
  apiName: "register-minpaku-listing",
  displayName: "Register Minpaku Listing",
  description: "Creates a new minpaku listing record as an AT Protocol PDS record, binding it to a verified operator.",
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
  description: "Creates a new booking record linking a guest to an available listing for the specified date range.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    totalAmountUsdc: reqDbl(),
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
  description: "Executes an on-chain USDC payment settlement for a confirmed booking on Base L2.",
  status: "active",
  parameterConfiguration: {
    settlementId: reqStr(),
    txHash: reqStr(),
    amountUsdc: reqDbl(),
    settledAt: reqTs(),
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
  description: "Calculates and distributes the tithe portion from a finalized settlement to the governing organization.",
  status: "active",
  parameterConfiguration: {
    titheId: reqStr(),
    titheRate: reqDbl(),
    titheAmountUsdc: reqDbl(),
    distributedAt: reqTs(),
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
  description: "Verifies a minpaku operator's license and regulatory compliance, enabling them to manage listings.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
