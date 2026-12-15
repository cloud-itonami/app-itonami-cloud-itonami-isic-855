import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAccommodationRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accommodationId: {
      displayName: 'AccommodationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accommodationType: {
      displayName: 'AccommodationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    participantId: {
      displayName: 'ParticipantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Approve a pending accessibility accommodation request for a test session participant.
   */
  export interface Params {
    readonly accommodationId: ActionParam.PrimitiveType<'string'>;

    readonly accommodationType: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly participantId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a pending accessibility accommodation request for a test session participant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAccommodationRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAccommodationRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a pending accessibility accommodation request for a test session participant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accommodationId
 * @param {ActionParam.PrimitiveType<"string">} accommodationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} participantId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAccommodationRequest extends ActionDefinition<approveAccommodationRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAccommodationRequest';
    description: 'Approve a pending accessibility accommodation request for a test session participant.';
    displayName: 'Approve Accommodation Request';
    modifiedEntities: {
      AccommodationRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAccommodationRequest.ParamsDefinition;
    rid: 'ri.action.approve-accommodation-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-accommodation-request';

    signatures: approveAccommodationRequest.Signatures;
  };
  apiName: 'approveAccommodationRequest';
  type: 'action';
  unsanitizedApiName: 'approve-accommodation-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAccommodationRequest: approveAccommodationRequest = {
  apiName: 'approveAccommodationRequest',
  type: 'action',
  unsanitizedApiName: 'approve-accommodation-request',
  osdkMetadata: $osdkMetadata,
};
