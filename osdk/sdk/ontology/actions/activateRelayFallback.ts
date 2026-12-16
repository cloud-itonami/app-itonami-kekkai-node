import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRelayFallback {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isPreferred: {
      displayName: 'IsPreferred';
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
    relayAddress: {
      displayName: 'RelayAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayLatencyMs: {
      displayName: 'RelayLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    relayPort: {
      displayName: 'RelayPort';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Switches to a relay endpoint as NAT traversal fallback when direct hole-punching has failed.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPreferred?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly relayAddress: ActionParam.PrimitiveType<'string'>;

    readonly relayLatencyMs: ActionParam.PrimitiveType<'integer'>;

    readonly relayPort: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Switches to a relay endpoint as NAT traversal fallback when direct hole-punching has failed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRelayFallback.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRelayFallback.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Switches to a relay endpoint as NAT traversal fallback when direct hole-punching has failed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPreferred]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} relayAddress
 * @param {ActionParam.PrimitiveType<"integer">} relayLatencyMs
 * @param {ActionParam.PrimitiveType<"integer">} relayPort
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRelayFallback extends ActionDefinition<activateRelayFallback.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRelayFallback';
    description: 'Switches to a relay endpoint as NAT traversal fallback when direct hole-punching has failed.';
    displayName: 'Activate Relay Fallback';
    modifiedEntities: {
      RelayEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRelayFallback.ParamsDefinition;
    rid: 'ri.action.activate-relay-fallback';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-relay-fallback';

    signatures: activateRelayFallback.Signatures;
  };
  apiName: 'activateRelayFallback';
  type: 'action';
  unsanitizedApiName: 'activate-relay-fallback';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRelayFallback: activateRelayFallback = {
  apiName: 'activateRelayFallback',
  type: 'action',
  unsanitizedApiName: 'activate-relay-fallback',
  osdkMetadata: $osdkMetadata,
};
