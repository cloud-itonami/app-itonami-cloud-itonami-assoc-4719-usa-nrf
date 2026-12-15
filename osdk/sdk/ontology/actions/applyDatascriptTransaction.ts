import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyDatascriptTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    txData: {
      displayName: 'TxData';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    txId: {
      displayName: 'TxId';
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
   * Applies an EDN-encoded datascript transaction to update the ontology store.
   */
  export interface Params {
    readonly appliedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly schemaVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly txData: ActionParam.PrimitiveType<'string'>;

    readonly txId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies an EDN-encoded datascript transaction to update the ontology store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyDatascriptTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyDatascriptTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies an EDN-encoded datascript transaction to update the ontology store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"integer">} [schemaVersion]
 * @param {ActionParam.PrimitiveType<"string">} txData
 * @param {ActionParam.PrimitiveType<"string">} txId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyDatascriptTransaction extends ActionDefinition<applyDatascriptTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyDatascriptTransaction';
    description: 'Applies an EDN-encoded datascript transaction to update the ontology store.';
    displayName: 'Apply Datascript Transaction';
    modifiedEntities: {
      DatascriptTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: applyDatascriptTransaction.ParamsDefinition;
    rid: 'ri.action.apply-datascript-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-datascript-transaction';

    signatures: applyDatascriptTransaction.Signatures;
  };
  apiName: 'applyDatascriptTransaction';
  type: 'action';
  unsanitizedApiName: 'apply-datascript-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyDatascriptTransaction: applyDatascriptTransaction = {
  apiName: 'applyDatascriptTransaction',
  type: 'action',
  unsanitizedApiName: 'apply-datascript-transaction',
  osdkMetadata: $osdkMetadata,
};
