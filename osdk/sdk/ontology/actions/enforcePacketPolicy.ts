import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforcePacketPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedCidrs: {
      displayName: 'AllowedCidrs';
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
    deniedCidrs: {
      displayName: 'DeniedCidrs';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyName: {
      displayName: 'PolicyName';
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
   * Apply or update a signed packet admission policy on the OS tunnel adapter.
   */
  export interface Params {
    readonly allowedCidrs: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deniedCidrs: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply or update a signed packet admission policy on the OS tunnel adapter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforcePacketPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforcePacketPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply or update a signed packet admission policy on the OS tunnel adapter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedCidrs
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deniedCidrs
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforcePacketPolicy extends ActionDefinition<enforcePacketPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforcePacketPolicy';
    description: 'Apply or update a signed packet admission policy on the OS tunnel adapter.';
    displayName: 'Enforce Packet Policy';
    modifiedEntities: {
      PacketPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: enforcePacketPolicy.ParamsDefinition;
    rid: 'ri.action.enforce-packet-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-packet-policy';

    signatures: enforcePacketPolicy.Signatures;
  };
  apiName: 'enforcePacketPolicy';
  type: 'action';
  unsanitizedApiName: 'enforce-packet-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforcePacketPolicy: enforcePacketPolicy = {
  apiName: 'enforcePacketPolicy',
  type: 'action',
  unsanitizedApiName: 'enforce-packet-policy',
  osdkMetadata: $osdkMetadata,
};
