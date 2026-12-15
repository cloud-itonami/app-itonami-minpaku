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

export namespace MinpakuGuest {
  export type PropertyKeys =
    | 'createdAt'
    | 'did'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'firstBookingAt'
    | 'governanceStatus'
    | 'guestId'
    | 'totalBookings'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bookings: MinpakuBooking.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Did'
     */
    readonly did: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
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
     *   display name: 'FirstBookingAt'
     */
    readonly firstBookingAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GuestId'
     */
    readonly guestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalBookings'
     */
    readonly totalBookings: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MinpakuGuest, MinpakuGuest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuGuest.Props = keyof MinpakuGuest.Props,
  > = $Osdk.Instance<MinpakuGuest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuGuest.Props = keyof MinpakuGuest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MinpakuGuest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MinpakuGuest';
  primaryKeyApiName: 'guestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MinpakuGuest.ObjectSet;
    props: MinpakuGuest.Props;
    linksType: MinpakuGuest.Links;
    strictProps: MinpakuGuest.StrictProps;
    requiredProps: 'guestId';
    apiName: 'MinpakuGuest';
    description: 'A guest entity identified by DID who makes bookings on the platform.';
    displayName: 'Minpaku Guest';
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
      bookings: $ObjectMetadata.Link<MinpakuBooking, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'guestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Did'
       */
      did: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FirstBookingAt'
       */
      firstBookingAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GuestId'
       */
      guestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalBookings'
       */
      totalBookings: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MinpakuGuest';
    status: 'ACTIVE';
    titleProperty: 'guestId';
    type: 'object';
    visibility: undefined;
  };
}

export const MinpakuGuest = {
  type: 'object',
  apiName: 'MinpakuGuest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'guestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MinpakuGuest',
  },
} satisfies MinpakuGuest & { internalDoNotUseMetadata: { rid: string } } as MinpakuGuest;
