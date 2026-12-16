import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMinpakuBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkInDate: {
      displayName: 'CheckInDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutDate: {
      displayName: 'CheckOutDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAmountUsdc: {
      displayName: 'TotalAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new booking record linking a guest to an available listing for the specified date range.
   */
  export interface Params {
    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkInDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new booking record linking a guest to an available listing for the specified date range.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMinpakuBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMinpakuBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new booking record linking a guest to an available listing for the specified date range.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInDate
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"double">} totalAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createMinpakuBooking extends ActionDefinition<createMinpakuBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMinpakuBooking';
    description: 'Creates a new booking record linking a guest to an available listing for the specified date range.';
    displayName: 'Create Minpaku Booking';
    modifiedEntities: {
      MinpakuBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: createMinpakuBooking.ParamsDefinition;
    rid: 'ri.action.create-minpaku-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-minpaku-booking';

    signatures: createMinpakuBooking.Signatures;
  };
  apiName: 'createMinpakuBooking';
  type: 'action';
  unsanitizedApiName: 'create-minpaku-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMinpakuBooking: createMinpakuBooking = {
  apiName: 'createMinpakuBooking',
  type: 'action',
  unsanitizedApiName: 'create-minpaku-booking',
  osdkMetadata: $osdkMetadata,
};
