import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMinpakuListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    address: {
      displayName: 'Address';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxGuests: {
      displayName: 'MaxGuests';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    nightlyRateUsdc: {
      displayName: 'NightlyRateUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new short-term rental property listing as an AT Protocol PDS record.
   */
  export interface Params {
    readonly address: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingId: ActionParam.PrimitiveType<'string'>;

    readonly maxGuests?: ActionParam.PrimitiveType<'integer'> | null;

    readonly nightlyRateUsdc: ActionParam.PrimitiveType<'double'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new short-term rental property listing as an AT Protocol PDS record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMinpakuListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMinpakuListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new short-term rental property listing as an AT Protocol PDS record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} address
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} listingId
 * @param {ActionParam.PrimitiveType<"integer">} [maxGuests]
 * @param {ActionParam.PrimitiveType<"double">} nightlyRateUsdc
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMinpakuListing extends ActionDefinition<registerMinpakuListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMinpakuListing';
    description: 'Register a new short-term rental property listing as an AT Protocol PDS record.';
    displayName: 'Register Minpaku Listing';
    modifiedEntities: {
      MinpakuListing: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMinpakuListing.ParamsDefinition;
    rid: 'ri.action.register-minpaku-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-minpaku-listing';

    signatures: registerMinpakuListing.Signatures;
  };
  apiName: 'registerMinpakuListing';
  type: 'action';
  unsanitizedApiName: 'register-minpaku-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMinpakuListing: registerMinpakuListing = {
  apiName: 'registerMinpakuListing',
  type: 'action',
  unsanitizedApiName: 'register-minpaku-listing',
  osdkMetadata: $osdkMetadata,
};
