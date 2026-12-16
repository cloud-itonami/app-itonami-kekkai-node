<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kekkai-node — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kekkai-node-v1`
- **Display Name**: Kekkai Overlay Node Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kekkaiOverlayNodeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kekkaiOverlayNodeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KekkaiNode` (PK: `entityId`) — A resident node agent instance in the kekkai overlay mesh, identified by its cryptographic public key.
- `PeerSession` (PK: `entityId`) — An established Noise IK session between two kekkai nodes, carrying encrypted data-plane traffic.
- `NetmapEntry` (PK: `entityId`) — A signed entry in the control-plane-published netmap describing a reachable node and its endpoints.
- `PacketPolicy` (PK: `entityId`) — A signed admission rule governing which packets are permitted through the OS packet adapter boundary.
- `OsTunnelAdapter` (PK: `entityId`) — A platform-specific packet adapter (Network Extension, VpnService, /dev/net/tun, or Windows device) bridging the kekkai data plane to the OS network stack.
- `RelayEndpoint` (PK: `entityId`) — A relay server endpoint used as NAT traversal fallback when direct hole-punching fails.
