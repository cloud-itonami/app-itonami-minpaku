import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MinpakuBooking } from './MinpakuBooking.js';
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

export namespace MinpakuTithe {
  export type PropertyKeys =
    | 'bookingId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDistributed'
    | 'recipientAddress'
    | 'titheAmountUsdc'
    | 'titheId'
    | 'titheRateBps'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly booking: $SingleLinkAccessor<MinpakuBooking>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'] | undefined;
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
     *   display name: 'IsDistributed'
     */
    readonly isDistributed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientAddress'
     */
    readonly recipientAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitheAmountUsdc'
     */
    readonly titheAmountUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitheId'
     */
    readonly titheId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TitheRateBps'
     */
    readonly titheRateBps: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MinpakuTithe, MinpakuTithe.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuTithe.Props = keyof MinpakuTithe.Props,
  > = $Osdk.Instance<MinpakuTithe, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuTithe.Props = keyof MinpakuTithe.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MinpakuTithe extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MinpakuTithe';
  primaryKeyApiName: 'titheId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MinpakuTithe.ObjectSet;
    props: MinpakuTithe.Props;
    linksType: MinpakuTithe.Links;
    strictProps: MinpakuTithe.StrictProps;
    requiredProps: 'titheId';
    apiName: 'MinpakuTithe';
    description: 'A tithe (tithe) distribution record derived from booking revenue.';
    displayName: 'Minpaku Tithe';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      booking: $ObjectMetadata.Link<MinpakuBooking, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'titheId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDistributed'
       */
      isDistributed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientAddress'
       */
      recipientAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitheAmountUsdc'
       */
      titheAmountUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitheId'
       */
      titheId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitheRateBps'
       */
      titheRateBps: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MinpakuTithe';
    status: 'ACTIVE';
    titleProperty: 'titheId';
    type: 'object';
    visibility: undefined;
  };
}

export const MinpakuTithe = {
  type: 'object',
  apiName: 'MinpakuTithe',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'titheId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MinpakuTithe',
  },
} satisfies MinpakuTithe & { internalDoNotUseMetadata: { rid: string } } as MinpakuTithe;
