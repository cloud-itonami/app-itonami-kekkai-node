import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKekkaiNode = defineObject({
  apiName: "KekkaiNode",
  displayName: "Kekkai Node",
  pluralDisplayName: "Kekkai Nodes",
  description: "A resident node agent instance in the kekkai overlay mesh, identified by its cryptographic public key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodePublicKey: str(),
    hostname: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    relayLatencyMs: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeerSession = defineObject({
  apiName: "PeerSession",
  displayName: "Peer Session",
  pluralDisplayName: "Peer Sessions",
  description: "An established Noise IK session between two kekkai nodes, carrying encrypted data-plane traffic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionKey: str(),
    establishedAt: ts(),
    bytesSent: int(),
    bytesReceived: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetmapEntry = defineObject({
  apiName: "NetmapEntry",
  displayName: "Netmap Entry",
  pluralDisplayName: "Netmap Entrys",
  description: "A signed entry in the control-plane-published netmap describing a reachable node and its endpoints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    signedAt: ts(),
    endpointCount: int(),
    isExpired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPacketPolicy = defineObject({
  apiName: "PacketPolicy",
  displayName: "Packet Policy",
  pluralDisplayName: "Packet Policys",
  description: "A signed admission rule governing which packets are permitted through the OS packet adapter boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyDigest: str(),
    ingressPermitted: bool(),
    enforcedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOsTunnelAdapter = defineObject({
  apiName: "OsTunnelAdapter",
  displayName: "OS Tunnel Adapter",
  pluralDisplayName: "OS Tunnel Adapters",
  description: "A platform-specific packet adapter (Network Extension, VpnService, /dev/net/tun, or Windows device) bridging the kekkai data plane to the OS network stack.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    adapterState: str(),
    registeredAt: ts(),
    tunnelMtu: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelayEndpoint = defineObject({
  apiName: "RelayEndpoint",
  displayName: "Relay Endpoint",
  pluralDisplayName: "Relay Endpoints",
  description: "A relay server endpoint used as NAT traversal fallback when direct hole-punching fails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayAddress: str(),
    relayPort: int(),
    relayLatencyMs: int(),
    isPreferred: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasPeerSession = defineLink({
  apiName: "nodeHasPeerSession",
  one: {
    object: objKekkaiNode,
    metadata: {
      apiName: "peerSessions",
      displayName: "peerSessions",
      pluralDisplayName: "peerSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerSession,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHasNetmapEntry = defineLink({
  apiName: "nodeHasNetmapEntry",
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
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetmapEntryDescribesNode = defineLink({
  apiName: "netmapEntryDescribesNode",
  one: {
    object: objNetmapEntry,
    metadata: {
      apiName: "describedNode",
      displayName: "describedNode",
      pluralDisplayName: "describedNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKekkaiNode,
    metadata: {
      apiName: "netmapEntries",
      displayName: "netmapEntries",
      pluralDisplayName: "netmapEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeUsesOsTunnelAdapter = defineLink({
  apiName: "nodeUsesOsTunnelAdapter",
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
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeUsesRelayEndpoint = defineLink({
  apiName: "nodeUsesRelayEndpoint",
  one: {
    object: objKekkaiNode,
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
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kekkaiOverlayNodeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kekkaiOverlayNodeGovernedRecords",
      displayName: "kekkaiOverlayNodeGovernedRecords",
      pluralDisplayName: "kekkaiOverlayNodeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKekkaiNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kekkaiOverlayNodeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kekkaiOverlayNodeDomainItems",
      displayName: "kekkaiOverlayNodeDomainItems",
      pluralDisplayName: "kekkaiOverlayNodeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKekkaiNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterOsTunnelAdapter = defineCreateObjectAction({
  objectType: objOsTunnelAdapter,
  apiName: "register-os-tunnel-adapter",
  displayName: "Register OS Tunnel Adapter",
  description: "Registers a platform-specific packet adapter with the node agent, binding it to the kekkai data plane.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    adapterState: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateNoiseIkHandshake = defineCreateObjectAction({
  objectType: objPeerSession,
  apiName: "initiate-noise-ik-handshake",
  displayName: "Initiate Noise IK Handshake",
  description: "Begins a mutually-authenticated Noise IK handshake with a remote peer node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionKey: reqStr(),
    establishedAt: reqTs(),
    bytesSent: reqInt(),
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
  description: "Applies a signed packet admission policy to the OS packet adapter boundary, validating or blocking packets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyDigest: reqStr(),
    ingressPermitted: reqBool(),
    enforcedAt: reqTs(),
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
  description: "Sends a signed heartbeat to the control plane, updating the node's liveness in the netmap.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodePublicKey: reqStr(),
    hostname: reqStr(),
    lastHeartbeat: reqTs(),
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
  description: "Requests and applies a fresh signed netmap from the control plane, updating all known node entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    signedAt: reqTs(),
    endpointCount: reqInt(),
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
  description: "Switches to a relay endpoint as NAT traversal fallback when direct hole-punching has failed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayAddress: reqStr(),
    relayPort: reqInt(),
    relayLatencyMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
