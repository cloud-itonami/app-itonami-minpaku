import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MinpakuBooking } from './MinpakuBooking.js';
import type { MinpakuOperator } from './MinpakuOperator.js';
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

export namespace MinpakuListing {
  export type PropertyKeys =
    | 'address'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'listingId'
    | 'maxGuests'
    | 'nightlyRateUsdc'
    | 'operatorId'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bookings: MinpakuBooking.ObjectSet;
    readonly operator: $SingleLinkAccessor<MinpakuOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Address'
     */
    readonly address: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaxGuests'
     */
    readonly maxGuests: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NightlyRateUsdc'
     */
    readonly nightlyRateUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MinpakuListing, MinpakuListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuListing.Props = keyof MinpakuListing.Props,
  > = $Osdk.Instance<MinpakuListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinpakuListing.Props = keyof MinpakuListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MinpakuListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MinpakuListing';
  primaryKeyApiName: 'listingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MinpakuListing.ObjectSet;
    props: MinpakuListing.Props;
    linksType: MinpakuListing.Links;
    strictProps: MinpakuListing.StrictProps;
    requiredProps: 'listingId';
    apiName: 'MinpakuListing';
    description: 'A short-term rental property listing registered as an AT Protocol PDS record.';
    displayName: 'Minpaku Listing';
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
      operator: $ObjectMetadata.Link<MinpakuOperator, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'listingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Address'
       */
      address: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxGuests'
       */
      maxGuests: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NightlyRateUsdc'
       */
      nightlyRateUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MinpakuListing';
    status: 'ACTIVE';
    titleProperty: 'listingId';
    type: 'object';
    visibility: undefined;
  };
}

export const MinpakuListing = {
  type: 'object',
  apiName: 'MinpakuListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'listingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MinpakuListing',
  },
} satisfies MinpakuListing & { internalDoNotUseMetadata: { rid: string } } as MinpakuListing;
