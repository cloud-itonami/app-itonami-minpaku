import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleMinpakuBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountUsdc: {
      displayName: 'AmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    txHash: {
      displayName: 'TxHash';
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
   * Executes an on-chain USDC payment settlement for a confirmed booking on Base L2.
   */
  export interface Params {
    readonly amountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly txHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes an on-chain USDC payment settlement for a confirmed booking on Base L2.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleMinpakuBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleMinpakuBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes an on-chain USDC payment settlement for a confirmed booking on Base L2.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountUsdc
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} settledAt
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"string">} txHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleMinpakuBooking extends ActionDefinition<settleMinpakuBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleMinpakuBooking';
    description: 'Executes an on-chain USDC payment settlement for a confirmed booking on Base L2.';
    displayName: 'Settle Minpaku Booking';
    modifiedEntities: {
      MinpakuSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleMinpakuBooking.ParamsDefinition;
    rid: 'ri.action.settle-minpaku-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-minpaku-booking';

    signatures: settleMinpakuBooking.Signatures;
  };
  apiName: 'settleMinpakuBooking';
  type: 'action';
  unsanitizedApiName: 'settle-minpaku-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleMinpakuBooking: settleMinpakuBooking = {
  apiName: 'settleMinpakuBooking',
  type: 'action',
  unsanitizedApiName: 'settle-minpaku-booking',
  osdkMetadata: $osdkMetadata,
};
