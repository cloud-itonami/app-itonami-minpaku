import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace distributeMinpakuTithe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: true;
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
    isDistributed: {
      displayName: 'IsDistributed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recipientAddress: {
      displayName: 'RecipientAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titheAmountUsdc: {
      displayName: 'TitheAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    titheId: {
      displayName: 'TitheId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titheRateBps: {
      displayName: 'TitheRateBps';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Distribute a calculated tithe amount from booking revenue to the designated recipient.
   */
  export interface Params {
    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDistributed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recipientAddress: ActionParam.PrimitiveType<'string'>;

    readonly titheAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly titheId: ActionParam.PrimitiveType<'string'>;

    readonly titheRateBps: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Distribute a calculated tithe amount from booking revenue to the designated recipient.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: distributeMinpakuTithe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<distributeMinpakuTithe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Distribute a calculated tithe amount from booking revenue to the designated recipient.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDistributed]
 * @param {ActionParam.PrimitiveType<"string">} recipientAddress
 * @param {ActionParam.PrimitiveType<"double">} titheAmountUsdc
 * @param {ActionParam.PrimitiveType<"string">} titheId
 * @param {ActionParam.PrimitiveType<"integer">} titheRateBps
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface distributeMinpakuTithe extends ActionDefinition<distributeMinpakuTithe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'distributeMinpakuTithe';
    description: 'Distribute a calculated tithe amount from booking revenue to the designated recipient.';
    displayName: 'Distribute Minpaku Tithe';
    modifiedEntities: {
      MinpakuTithe: {
        created: true;
        modified: false;
      };
    };
    parameters: distributeMinpakuTithe.ParamsDefinition;
    rid: 'ri.action.distribute-minpaku-tithe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'distribute-minpaku-tithe';

    signatures: distributeMinpakuTithe.Signatures;
  };
  apiName: 'distributeMinpakuTithe';
  type: 'action';
  unsanitizedApiName: 'distribute-minpaku-tithe';
  osdkMetadata: typeof $osdkMetadata;
}

export const distributeMinpakuTithe: distributeMinpakuTithe = {
  apiName: 'distributeMinpakuTithe',
  type: 'action',
  unsanitizedApiName: 'distribute-minpaku-tithe',
  osdkMetadata: $osdkMetadata,
};
