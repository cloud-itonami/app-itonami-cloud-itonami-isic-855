import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignProctorToSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentId: {
      displayName: 'AssignmentId';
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
    isSupervisor: {
      displayName: 'IsSupervisor';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proctorId: {
      displayName: 'ProctorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seatingRow: {
      displayName: 'SeatingRow';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    seatingSeat: {
      displayName: 'SeatingSeat';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Create a proctor assignment linking a proctor to a test session with specified role and seating.
   */
  export interface Params {
    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSupervisor?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proctorId: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly seatingRow?: ActionParam.PrimitiveType<'integer'> | null;

    readonly seatingSeat?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a proctor assignment linking a proctor to a test session with specified role and seating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignProctorToSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignProctorToSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a proctor assignment linking a proctor to a test session with specified role and seating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSupervisor]
 * @param {ActionParam.PrimitiveType<"string">} proctorId
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"integer">} [seatingRow]
 * @param {ActionParam.PrimitiveType<"integer">} [seatingSeat]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignProctorToSession extends ActionDefinition<assignProctorToSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignProctorToSession';
    description: 'Create a proctor assignment linking a proctor to a test session with specified role and seating.';
    displayName: 'Assign Proctor to Session';
    modifiedEntities: {
      ProctorAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignProctorToSession.ParamsDefinition;
    rid: 'ri.action.assign-proctor-to-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-proctor-to-session';

    signatures: assignProctorToSession.Signatures;
  };
  apiName: 'assignProctorToSession';
  type: 'action';
  unsanitizedApiName: 'assign-proctor-to-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignProctorToSession: assignProctorToSession = {
  apiName: 'assignProctorToSession',
  type: 'action',
  unsanitizedApiName: 'assign-proctor-to-session',
  osdkMetadata: $osdkMetadata,
};
