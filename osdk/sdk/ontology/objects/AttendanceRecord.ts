import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TestSession } from './TestSession.js';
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

export namespace AttendanceRecord {
  export type PropertyKeys =
    | 'attendanceId'
    | 'checkInTime'
    | 'checkOutTime'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPresent'
    | 'participantId'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly testSession: $SingleLinkAccessor<TestSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttendanceId'
     */
    readonly attendanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckInTime'
     */
    readonly checkInTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckOutTime'
     */
    readonly checkOutTime: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsPresent'
     */
    readonly isPresent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParticipantId'
     */
    readonly participantId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AttendanceRecord, AttendanceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttendanceRecord.Props = keyof AttendanceRecord.Props,
  > = $Osdk.Instance<AttendanceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttendanceRecord.Props = keyof AttendanceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttendanceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttendanceRecord';
  primaryKeyApiName: 'attendanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttendanceRecord.ObjectSet;
    props: AttendanceRecord.Props;
    linksType: AttendanceRecord.Links;
    strictProps: AttendanceRecord.StrictProps;
    requiredProps: 'attendanceId';
    apiName: 'AttendanceRecord';
    description: 'An attendance log entry recording participant check-in or check-out for a test session.';
    displayName: 'Attendance Record';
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
      testSession: $ObjectMetadata.Link<TestSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attendanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttendanceId'
       */
      attendanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckInTime'
       */
      checkInTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckOutTime'
       */
      checkOutTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsPresent'
       */
      isPresent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParticipantId'
       */
      participantId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AttendanceRecord';
    status: 'ACTIVE';
    titleProperty: 'attendanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttendanceRecord = {
  type: 'object',
  apiName: 'AttendanceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attendanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttendanceRecord',
  },
} satisfies AttendanceRecord & { internalDoNotUseMetadata: { rid: string } } as AttendanceRecord;
