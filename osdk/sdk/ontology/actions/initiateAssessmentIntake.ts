import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateAssessmentIntake {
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
   * Creates a new AssessmentRecord and transitions it to the intake state, triggering the ValuationActor graph entry point.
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
     * Creates a new AssessmentRecord and transitions it to the intake state, triggering the ValuationActor graph entry point.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateAssessmentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateAssessmentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new AssessmentRecord and transitions it to the intake state, triggering the ValuationActor graph entry point.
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
export interface initiateAssessmentIntake extends ActionDefinition<initiateAssessmentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateAssessmentIntake';
    description: 'Creates a new AssessmentRecord and transitions it to the intake state, triggering the ValuationActor graph entry point.';
    displayName: 'Initiate Assessment Intake';
    modifiedEntities: {
      AssessmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateAssessmentIntake.ParamsDefinition;
    rid: 'ri.action.initiate-assessment-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-assessment-intake';

    signatures: initiateAssessmentIntake.Signatures;
  };
  apiName: 'initiateAssessmentIntake';
  type: 'action';
  unsanitizedApiName: 'initiate-assessment-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateAssessmentIntake: initiateAssessmentIntake = {
  apiName: 'initiateAssessmentIntake',
  type: 'action',
  unsanitizedApiName: 'initiate-assessment-intake',
  osdkMetadata: $osdkMetadata,
};
