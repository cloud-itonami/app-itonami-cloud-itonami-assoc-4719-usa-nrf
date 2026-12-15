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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-4719-usa-nrf under ADR-2608130100 and ADR-0093.",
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

export const objRetailRuleCatalogEntry = defineObject({
  apiName: "RetailRuleCatalogEntry",
  displayName: "Retail Rule Catalog Entry",
  pluralDisplayName: "Retail Rule Catalog Entrys",
  description: "A single industry rule or best-practice entry published by the NRF for ISIC 4719 (other retail sale in non-specialized stores).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    isicCode: str(),
    effectiveDate: ts(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationFact = defineObject({
  apiName: "AssociationFact",
  displayName: "Association Fact",
  pluralDisplayName: "Association Facts",
  description: "A Kotoba-encoded fact about the NRF association, its membership, or governance structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factKey: str(),
    factValue: str(),
    sourceAuthority: str(),
    assertedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance entity responsible for maintaining the NRF rule catalog and enforcing association-compliance policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    licenseType: str(),
    socialImpactTags: str(),
    lastPolicyUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable record in the audit ledger tracking changes to rules, facts, or governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC (International Standard Industrial Classification) category used to scope retail rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    isicLabel: str(),
    sectionCode: str(),
    divisionCode: str(),
    linkedAssocCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatascriptTransaction = defineObject({
  apiName: "DatascriptTransaction",
  displayName: "Datascript Transaction",
  pluralDisplayName: "Datascript Transactions",
  description: "A DataScript EDN transaction used to apply ontology changes to the local datascript store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txId: str(),
    txData: str(),
    appliedAt: ts(),
    isReversible: bool(),
    schemaVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogEntryBelongsToClassification = defineLink({
  apiName: "catalogEntryBelongsToClassification",
  one: {
    object: objRetailRuleCatalogEntry,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicClassification,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesCatalogEntries = defineLink({
  apiName: "governorOverseesCatalogEntries",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailRuleCatalogEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationFactAssertedByGovernor = defineLink({
  apiName: "associationFactAssertedByGovernor",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "associationFacts",
      displayName: "associationFacts",
      pluralDisplayName: "associationFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationFact,
    metadata: {
      apiName: "governingBody",
      displayName: "governingBody",
      pluralDisplayName: "governingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordsAction = defineLink({
  apiName: "auditLedgerRecordsAction",
  one: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "targetEntry",
      displayName: "targetEntry",
      pluralDisplayName: "targetEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailRuleCatalogEntry,
    metadata: {
      apiName: "ledgerRecords",
      displayName: "ledgerRecords",
      pluralDisplayName: "ledgerRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatascriptTransactionModifiesEntry = defineLink({
  apiName: "datascriptTransactionModifiesEntry",
  one: {
    object: objDatascriptTransaction,
    metadata: {
      apiName: "modifiedEntry",
      displayName: "modifiedEntry",
      pluralDisplayName: "modifiedEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailRuleCatalogEntry,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRetailRuleEntry = defineCreateObjectAction({
  objectType: objRetailRuleCatalogEntry,
  apiName: "publish-retail-rule-entry",
  displayName: "Publish Retail Rule Entry",
  description: "Publishes a new or updated retail rule catalog entry under NRF governance, creating an audit ledger record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertAssociationFact = defineCreateObjectAction({
  objectType: objAssociationFact,
  apiName: "assert-association-fact",
  displayName: "Assert Association Fact",
  description: "Asserts a new fact about the NRF association with source authority and verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factKey: reqStr(),
    factValue: reqStr(),
    sourceAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerRecord = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "seal-audit-ledger-record",
  displayName: "Seal Audit Ledger Record",
  description: "Marks an audit ledger record as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyDatascriptTransaction = defineCreateObjectAction({
  objectType: objDatascriptTransaction,
  apiName: "apply-datascript-transaction",
  displayName: "Apply Datascript Transaction",
  description: "Applies an EDN-encoded datascript transaction to update the ontology store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    txId: reqStr(),
    txData: reqStr(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireCatalogEntry = defineCreateObjectAction({
  objectType: objRetailRuleCatalogEntry,
  apiName: "retire-catalog-entry",
  displayName: "Retire Catalog Entry",
  description: "Retires an existing retail rule catalog entry, setting its review status to retired.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
