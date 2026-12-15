export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-4719-usa-nrf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-47-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nrfretailrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc4719UsaNr" as const;
export const ONTOLOGY_DISPLAY_NAME = "NRF Retail Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the National Retail Federation industry-association rule catalog aligned to ISIC 4719, governing retail compliance rules, association facts, and audit-ledger governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nrf-retail-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailRuleCatalogEntry": "entityId",
  "AssociationFact": "entityId",
  "ComplianceGovernor": "entityId",
  "AuditLedgerRecord": "entityId",
  "IsicClassification": "entityId",
  "DatascriptTransaction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-retail-rule-entry": {
    "objectType": "RetailRuleCatalogEntry",
    "primaryKey": "entityId"
  },
  "assert-association-fact": {
    "objectType": "AssociationFact",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-record": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "entityId"
  },
  "apply-datascript-transaction": {
    "objectType": "DatascriptTransaction",
    "primaryKey": "entityId"
  },
  "retire-catalog-entry": {
    "objectType": "RetailRuleCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
