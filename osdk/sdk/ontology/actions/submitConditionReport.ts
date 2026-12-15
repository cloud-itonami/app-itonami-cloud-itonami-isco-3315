import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitConditionReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    damageSeverity: {
      displayName: 'DamageSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    photographCount: {
      displayName: 'PhotographCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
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
   * Links a robot-generated PropertyConditionReport to an active AssessmentRecord and advances the workflow to the advise state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly damageSeverity: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly photographCount: ActionParam.PrimitiveType<'integer'>;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a robot-generated PropertyConditionReport to an active AssessmentRecord and advances the workflow to the advise state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitConditionReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitConditionReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a robot-generated PropertyConditionReport to an active AssessmentRecord and advances the workflow to the advise state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} damageSeverity
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"integer">} photographCount
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitConditionReport extends ActionDefinition<submitConditionReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitConditionReport';
    description: 'Links a robot-generated PropertyConditionReport to an active AssessmentRecord and advances the workflow to the advise state.';
    displayName: 'Submit Condition Report';
    modifiedEntities: {
      PropertyConditionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: submitConditionReport.ParamsDefinition;
    rid: 'ri.action.submit-condition-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-condition-report';

    signatures: submitConditionReport.Signatures;
  };
  apiName: 'submitConditionReport';
  type: 'action';
  unsanitizedApiName: 'submit-condition-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitConditionReport: submitConditionReport = {
  apiName: 'submitConditionReport',
  type: 'action',
  unsanitizedApiName: 'submit-condition-report',
  osdkMetadata: $osdkMetadata,
};
