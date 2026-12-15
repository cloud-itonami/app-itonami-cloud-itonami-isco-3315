import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitAssessmentDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentType: {
      displayName: 'AssessmentType';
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lossAmount: {
      displayName: 'LossAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    propertyAddress: {
      displayName: 'PropertyAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Finalizes the AssessmentRecord by committing the valuation decision after governor approval, writing an audit ledger entry.
   */
  export interface Params {
    readonly assessmentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lossAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly propertyAddress: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes the AssessmentRecord by committing the valuation decision after governor approval, writing an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitAssessmentDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitAssessmentDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes the AssessmentRecord by committing the valuation decision after governor approval, writing an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [lossAmount]
 * @param {ActionParam.PrimitiveType<"string">} propertyAddress
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitAssessmentDecision extends ActionDefinition<commitAssessmentDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitAssessmentDecision';
    description: 'Finalizes the AssessmentRecord by committing the valuation decision after governor approval, writing an audit ledger entry.';
    displayName: 'Commit Assessment Decision';
    modifiedEntities: {
      AssessmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: commitAssessmentDecision.ParamsDefinition;
    rid: 'ri.action.commit-assessment-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-assessment-decision';

    signatures: commitAssessmentDecision.Signatures;
  };
  apiName: 'commitAssessmentDecision';
  type: 'action';
  unsanitizedApiName: 'commit-assessment-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitAssessmentDecision: commitAssessmentDecision = {
  apiName: 'commitAssessmentDecision',
  type: 'action',
  unsanitizedApiName: 'commit-assessment-decision',
  osdkMetadata: $osdkMetadata,
};
