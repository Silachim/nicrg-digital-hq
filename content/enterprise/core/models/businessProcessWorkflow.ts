/* =====================================================================
   Enterprise Business Process & Workflow Model (EBPWM)
   NICRG Enterprise Platform

   Description:
   Enterprise model for business processes, workflow definitions,
   workflow execution, approvals, automation, SLA management,
   decision gateways, and orchestration.
===================================================================== */

import * as T from "../types";
import { Identity } from "./identity";
import { Lifecycle } from "./lifecycle";
import { Metadata } from "./metadata";
import { TemporalContext } from "./temporal";

/* =====================================================================
   Process Definition
===================================================================== */

export interface BusinessProcessDefinition {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

  version: string;

  owner?: Identity;

}

/* =====================================================================
   Workflow Stage
===================================================================== */

export interface WorkflowStage {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

  sequence: number;

  mandatory: boolean;

}

/* =====================================================================
   Task Definition
===================================================================== */

export interface WorkflowTask {

  id: T.Identifier;

  code?: T.Code;

  title: string;

  description?: string;

  assignedTo?: Identity;

  dueDate?: T.ISODate;

  completed: boolean;

  completedAt?: T.Timestamp;

}

/* =====================================================================
   Approval Step
===================================================================== */

export interface ApprovalStep {

  id: T.Identifier;

  approver?: Identity;

  decision?:
    | "Pending"
    | "Approved"
    | "Rejected"
    | "Returned";

  comments?: string;

  decisionDate?: T.Timestamp;

}

/* =====================================================================
   Decision Gateway
===================================================================== */

export interface DecisionGateway {

  id: T.Identifier;

  name: string;

  condition: string;

  truePath: string;

  falsePath: string;

}

/* =====================================================================
   Automation Rule
===================================================================== */

export interface AutomationRule {

  id: T.Identifier;

  trigger: string;

  condition?: string;

  action: string;

  enabled: boolean;

}

/* =====================================================================
   Service Level Agreement
===================================================================== */

export interface SLAConfiguration {

  targetDurationHours: number;

  escalationAfterHours?: number;

  notifyBeforeHours?: number;

}

/* =====================================================================
   Workflow Instance
===================================================================== */

export interface WorkflowInstance {

  id: T.Identifier;

  process?: BusinessProcessDefinition;

  currentStage?: WorkflowStage;

  status:
    | "Draft"
    | "Running"
    | "Completed"
    | "Cancelled"
    | "Suspended";

  startedAt?: T.Timestamp;

  completedAt?: T.Timestamp;

}

/* =====================================================================
   Enterprise Business Process
===================================================================== */

export interface BusinessProcessWorkflow {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  process: BusinessProcessDefinition;

  stages: WorkflowStage[];

  tasks?: WorkflowTask[];

  approvals?: ApprovalStep[];

  gateways?: DecisionGateway[];

  automationRules?: AutomationRule[];

  sla?: SLAConfiguration;

  instance?: WorkflowInstance;

  temporal?: TemporalContext;

  lifecycle?: Lifecycle;

  metadata?: Metadata;

}