import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOsTunnelAdapter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterType: {
      displayName: 'AdapterType';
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
    lastActiveAt: {
      displayName: 'LastActiveAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    packetsAdmitted: {
      displayName: 'PacketsAdmitted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tunnelInterfaceName: {
      displayName: 'TunnelInterfaceName';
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
   * Register a platform-specific packet adapter (Network Extension, VpnService, tun, or Windows device) with the node agent.
   */
  export interface Params {
    readonly adapterType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastActiveAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly packetsAdmitted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly tunnelInterfaceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a platform-specific packet adapter (Network Extension, VpnService, tun, or Windows device) with the node agent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOsTunnelAdapter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOsTunnelAdapter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a platform-specific packet adapter (Network Extension, VpnService, tun, or Windows device) with the node agent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActiveAt]
 * @param {ActionParam.PrimitiveType<"integer">} [packetsAdmitted]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"string">} tunnelInterfaceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOsTunnelAdapter extends ActionDefinition<registerOsTunnelAdapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOsTunnelAdapter';
    description: 'Register a platform-specific packet adapter (Network Extension, VpnService, tun, or Windows device) with the node agent.';
    displayName: 'Register OS Tunnel Adapter';
    modifiedEntities: {
      OsTunnelAdapter: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOsTunnelAdapter.ParamsDefinition;
    rid: 'ri.action.register-os-tunnel-adapter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-os-tunnel-adapter';

    signatures: registerOsTunnelAdapter.Signatures;
  };
  apiName: 'registerOsTunnelAdapter';
  type: 'action';
  unsanitizedApiName: 'register-os-tunnel-adapter';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOsTunnelAdapter: registerOsTunnelAdapter = {
  apiName: 'registerOsTunnelAdapter',
  type: 'action',
  unsanitizedApiName: 'register-os-tunnel-adapter',
  osdkMetadata: $osdkMetadata,
};
