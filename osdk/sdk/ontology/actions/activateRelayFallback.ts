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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPingLatencyMs: {
      displayName: 'LastPingLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    relayPort: {
      displayName: 'RelayPort';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    relayPublicKey: {
      displayName: 'RelayPublicKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayUrl: {
      displayName: 'RelayUrl';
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
   * Switch a peer session to use a DERP-equivalent relay when NAT hole punching fails.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPingLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly relayPort: ActionParam.PrimitiveType<'integer'>;

    readonly relayPublicKey: ActionParam.PrimitiveType<'string'>;

    readonly relayUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Switch a peer session to use a DERP-equivalent relay when NAT hole punching fails.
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
 * Switch a peer session to use a DERP-equivalent relay when NAT hole punching fails.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [lastPingLatencyMs]
 * @param {ActionParam.PrimitiveType<"integer">} relayPort
 * @param {ActionParam.PrimitiveType<"string">} relayPublicKey
 * @param {ActionParam.PrimitiveType<"string">} relayUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRelayFallback extends ActionDefinition<activateRelayFallback.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRelayFallback';
    description: 'Switch a peer session to use a DERP-equivalent relay when NAT hole punching fails.';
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
