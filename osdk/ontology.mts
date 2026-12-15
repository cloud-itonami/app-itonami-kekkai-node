import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kekkai-node under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKekkaiNode = defineObject({
  apiName: "KekkaiNode",
  displayName: "Kekkai Node",
  pluralDisplayName: "Kekkai Nodes",
  description: "A resident node agent process in the kekkai overlay, identified by its cryptographic public key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicKey: str(),
    hostname: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    platform: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeerSession = defineObject({
  apiName: "PeerSession",
  displayName: "Peer Session",
  pluralDisplayName: "Peer Sessions",
  description: "A mutually-authenticated Noise IK session between two kekkai nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    localPublicKey: str(),
    remotePublicKey: str(),
    establishedAt: ts(),
    bytesSent: int(),
    bytesReceived: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetmapEntry = defineObject({
  apiName: "NetmapEntry",
  displayName: "Netmap Entry",
  pluralDisplayName: "Netmap Entrys",
  description: "A signed netmap record published by the kekkai control plane, describing reachable nodes and their addresses.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodePublicKey: str(),
    addresses: str(),
    signedAt: ts(),
    isExpired: bool(),
    version: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelayEndpoint = defineObject({
  apiName: "RelayEndpoint",
  displayName: "Relay Endpoint",
  pluralDisplayName: "Relay Endpoints",
  description: "A DERP-equivalent relay server used as NAT traversal fallback when hole punching fails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayUrl: str(),
    relayPort: int(),
    relayPublicKey: str(),
    lastPingLatencyMs: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPacketPolicy = defineObject({
  apiName: "PacketPolicy",
  displayName: "Packet Policy",
  pluralDisplayName: "Packet Policys",
  description: "A signed policy governing which packets are admitted through the OS packet adapter (tunnel interface).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    allowedCidrs: str(),
    deniedCidrs: str(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOsTunnelAdapter = defineObject({
  apiName: "OsTunnelAdapter",
  displayName: "OS Tunnel Adapter",
  pluralDisplayName: "OS Tunnel Adapters",
  description: "A platform-specific packet adapter boundary (Network Extension, VpnService, /dev/net/tun, or Windows device) that admits packets into the kekkai overlay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterType: str(),
    platform: str(),
    tunnelInterfaceName: str(),
    packetsAdmitted: int(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParticipatesInSession = defineLink({
  apiName: "participatesInSession",
  one: {
    object: objKekkaiNode,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerSession,
    metadata: {
      apiName: "participantNodes",
      displayName: "participantNodes",
      pluralDisplayName: "participantNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvertisesInNetmap = defineLink({
  apiName: "advertisesInNetmap",
  one: {
    object: objKekkaiNode,
    metadata: {
      apiName: "netmapEntries",
      displayName: "netmapEntries",
      pluralDisplayName: "netmapEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetmapEntry,
    metadata: {
      apiName: "advertisedNode",
      displayName: "advertisedNode",
      pluralDisplayName: "advertisedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUsesRelayFallback = defineLink({
  apiName: "usesRelayFallback",
  one: {
    object: objPeerSession,
    metadata: {
      apiName: "relayEndpoints",
      displayName: "relayEndpoints",
      pluralDisplayName: "relayEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelayEndpoint,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnforcesPolicy = defineLink({
  apiName: "enforcesPolicy",
  one: {
    object: objOsTunnelAdapter,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPacketPolicy,
    metadata: {
      apiName: "enforcingAdapter",
      displayName: "enforcingAdapter",
      pluralDisplayName: "enforcingAdapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesThroughAdapter = defineLink({
  apiName: "routesThroughAdapter",
  one: {
    object: objKekkaiNode,
    metadata: {
      apiName: "tunnelAdapters",
      displayName: "tunnelAdapters",
      pluralDisplayName: "tunnelAdapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOsTunnelAdapter,
    metadata: {
      apiName: "routedNode",
      displayName: "routedNode",
      pluralDisplayName: "routedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateNoiseIkHandshake = defineCreateObjectAction({
  objectType: objPeerSession,
  apiName: "initiate-noise-ik-handshake",
  displayName: "Initiate Noise IK Handshake",
  description: "Begin a mutually-authenticated Noise IK session between two kekkai nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    localPublicKey: reqStr(),
    remotePublicKey: reqStr(),
    establishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshSignedNetmap = defineCreateObjectAction({
  objectType: objNetmapEntry,
  apiName: "refresh-signed-netmap",
  displayName: "Refresh Signed Netmap",
  description: "Pull the latest signed netmap from the kekkai control plane and update local entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodePublicKey: reqStr(),
    addresses: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRelayFallback = defineCreateObjectAction({
  objectType: objRelayEndpoint,
  apiName: "activate-relay-fallback",
  displayName: "Activate Relay Fallback",
  description: "Switch a peer session to use a DERP-equivalent relay when NAT hole punching fails.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayUrl: reqStr(),
    relayPort: reqInt(),
    relayPublicKey: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforcePacketPolicy = defineCreateObjectAction({
  objectType: objPacketPolicy,
  apiName: "enforce-packet-policy",
  displayName: "Enforce Packet Policy",
  description: "Apply or update a signed packet admission policy on the OS tunnel adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    allowedCidrs: reqStr(),
    deniedCidrs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOsTunnelAdapter = defineCreateObjectAction({
  objectType: objOsTunnelAdapter,
  apiName: "register-os-tunnel-adapter",
  displayName: "Register OS Tunnel Adapter",
  description: "Register a platform-specific packet adapter (Network Extension, VpnService, tun, or Windows device) with the node agent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterType: reqStr(),
    platform: reqStr(),
    tunnelInterfaceName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitHeartbeat = defineCreateObjectAction({
  objectType: objKekkaiNode,
  apiName: "emit-heartbeat",
  displayName: "Emit Heartbeat",
  description: "Send a signed heartbeat to the control plane to confirm node liveness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicKey: reqStr(),
    hostname: reqStr(),
    lastHeartbeat: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
