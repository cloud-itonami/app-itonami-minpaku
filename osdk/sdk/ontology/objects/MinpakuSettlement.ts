import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MinpakuBooking } from './MinpakuBooking.js';
import type { MinpakuTithe } from './MinpakuTithe.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MinpakuSettlement {
  export type PropertyKeys =
    | 'amountUsdc'
    | 'bookingId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFinalized'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'settledAt'
    | 'settlementId'
    | 'txHash'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly booking: $SingleLinkAccessor<MinpakuBooking>;
    readonly titheRecords: MinpakuTithe.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AmountUsdc'
     */
    readonly amountUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TxHash'
     */
    readonly txHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MinpakuSettlement, MinpakuSettlement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuSettlement.Props = keyof MinpakuSettlement.Props,
  > = $Osdk.Instance<MinpakuSettlement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuSettlement.Props = keyof MinpakuSettlement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MinpakuSettlement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MinpakuSettlement';
  primaryKeyApiName: 'settlementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MinpakuSettlement.ObjectSet;
    props: MinpakuSettlement.Props;
    linksType: MinpakuSettlement.Links;
    strictProps: MinpakuSettlement.StrictProps;
    requiredProps: 'settlementId';
    apiName: 'MinpakuSettlement';
    description: 'An on-chain USDC payment settlement record for a completed booking, executed on Base L2.';
    displayName: 'Minpaku Settlement';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      booking: $ObjectMetadata.Link<MinpakuBooking, false>;
      titheRecords: $ObjectMetadata.Link<MinpakuTithe, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'settlementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AmountUsdc'
       */
      amountUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TxHash'
       */
      txHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MinpakuSettlement';
    status: 'ACTIVE';
    titleProperty: 'settlementId';
    type: 'object';
    visibility: undefined;
  };
}

export const MinpakuSettlement = {
  type: 'object',
  apiName: 'MinpakuSettlement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'settlementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MinpakuSettlement',
  },
} satisfies MinpakuSettlement & { internalDoNotUseMetadata: { rid: string } } as MinpakuSettlement;
