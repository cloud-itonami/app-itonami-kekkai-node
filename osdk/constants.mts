export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kekkai-node" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kekkai-node-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kekkainodeoverlay" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKekkaiNode" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kekkai Node Overlay" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kekkai overlay node agent: Noise IK data-plane peers, NAT traversal, relay mesh, MagicDNS, and OS packet-adapter boundaries." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kekkai-node-overlay-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KekkaiNode": "entityId",
  "PeerSession": "entityId",
  "NetmapEntry": "entityId",
  "RelayEndpoint": "entityId",
  "PacketPolicy": "entityId",
  "OsTunnelAdapter": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-noise-ik-handshake": {
    "objectType": "PeerSession",
    "primaryKey": "entityId"
  },
  "refresh-signed-netmap": {
    "objectType": "NetmapEntry",
    "primaryKey": "entityId"
  },
  "activate-relay-fallback": {
    "objectType": "RelayEndpoint",
    "primaryKey": "entityId"
  },
  "enforce-packet-policy": {
    "objectType": "PacketPolicy",
    "primaryKey": "entityId"
  },
  "register-os-tunnel-adapter": {
    "objectType": "OsTunnelAdapter",
    "primaryKey": "entityId"
  },
  "emit-heartbeat": {
    "objectType": "KekkaiNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
