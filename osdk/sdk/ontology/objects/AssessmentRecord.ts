import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PracticeEngagement } from './PracticeEngagement.js';
import type { PropertyConditionReport } from './PropertyConditionReport.js';
import type { ApprovalRequest } from './ApprovalRequest.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AssessmentRecord {
  export type PropertyKeys =
    | 'assessmentType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'lossAmount'
    | 'propertyAddress'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvalRequests: ApprovalRequest.ObjectSet;
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly conditionReports: PropertyConditionReport.ObjectSet;
    readonly engagement: $SingleLinkAccessor<PracticeEngagement>;
    readonly governingPolicy: $SingleLinkAccessor<GovernorPolicy>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentType'
     */
    readonly assessmentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LossAmount'
     */
    readonly lossAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PropertyAddress'
     */
    readonly propertyAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AssessmentRecord, AssessmentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssessmentRecord.Props = keyof AssessmentRecord.Props,
  > = $Osdk.Instance<AssessmentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssessmentRecord.Props = keyof AssessmentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssessmentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssessmentRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssessmentRecord.ObjectSet;
    props: AssessmentRecord.Props;
    linksType: AssessmentRecord.Links;
    strictProps: AssessmentRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AssessmentRecord';
    description: 'A single property valuation or loss assessment engagement managed by the ValuationActor state graph.';
    displayName: 'Valuation Assessment Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      approvalRequests: $ObjectMetadata.Link<ApprovalRequest, true>;
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      conditionReports: $ObjectMetadata.Link<PropertyConditionReport, true>;
      engagement: $ObjectMetadata.Link<PracticeEngagement, false>;
      governingPolicy: $ObjectMetadata.Link<GovernorPolicy, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentType'
       */
      assessmentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LossAmount'
       */
      lossAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PropertyAddress'
       */
      propertyAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AssessmentRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssessmentRecord = {
  type: 'object',
  apiName: 'AssessmentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssessmentRecord',
  },
} satisfies AssessmentRecord & { internalDoNotUseMetadata: { rid: string } } as AssessmentRecord;
