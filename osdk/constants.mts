export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-855" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-855-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.testadministrationlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic855" as const;
export const ONTOLOGY_DISPLAY_NAME = "Test Administration Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating educational testing logistics including session scheduling, proctor assignments, supply management, attendance tracking, and safety-concern flagging within ISIC 855 education" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/test-administration-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TestSession": "sessionId",
  "ProctorAssignment": "assignmentId",
  "SupplyItem": "supplyId",
  "AttendanceRecord": "attendanceId",
  "SafetyConcern": "concernId",
  "AccommodationRequest": "accommodationId"
} as const;
export const ACTION_BINDINGS = {
  "register-test-session": {
    "objectType": "TestSession",
    "primaryKey": "sessionId"
  },
  "assign-proctor-to-session": {
    "objectType": "ProctorAssignment",
    "primaryKey": "assignmentId"
  },
  "log-participant-check-in": {
    "objectType": "AttendanceRecord",
    "primaryKey": "attendanceId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "approve-accommodation-request": {
    "objectType": "AccommodationRequest",
    "primaryKey": "accommodationId"
  },
  "verify-test-session": {
    "objectType": "TestSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
