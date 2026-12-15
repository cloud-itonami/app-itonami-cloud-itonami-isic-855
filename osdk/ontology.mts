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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-855 under ADR-2608130100 and ADR-0093.",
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

export const objTestSession = defineObject({
  apiName: "TestSession",
  displayName: "Test Session",
  pluralDisplayName: "Test Sessions",
  description: "A scheduled examination session with registered participants, assigned proctors, and venue allocation.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    sessionName: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    venueId: str(),
    capacity: int(),
    isRegistered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProctorAssignment = defineObject({
  apiName: "ProctorAssignment",
  displayName: "Proctor Assignment",
  pluralDisplayName: "Proctor Assignments",
  description: "An assignment linking a proctor to a specific test session with role and seating details.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    proctorId: str(),
    sessionId: str(),
    role: str(),
    seatingRow: int(),
    seatingSeat: int(),
    isSupervisor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyItem = defineObject({
  apiName: "SupplyItem",
  displayName: "Supply Item",
  pluralDisplayName: "Supply Items",
  description: "A physical supply item required for test administration, tracked by quantity and category.",
  primaryKeyPropertyApiName: "supplyId",
  titlePropertyApiName: "supplyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyId: str(),
    itemName: str(),
    category: str(),
    quantity: int(),
    minimumRequired: int(),
    isStocked: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttendanceRecord = defineObject({
  apiName: "AttendanceRecord",
  displayName: "Attendance Record",
  pluralDisplayName: "Attendance Records",
  description: "An attendance log entry recording participant check-in or check-out for a test session.",
  primaryKeyPropertyApiName: "attendanceId",
  titlePropertyApiName: "attendanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attendanceId: str(),
    participantId: str(),
    sessionId: str(),
    checkInTime: ts(),
    checkOutTime: ts(),
    isPresent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety concern during test administration requiring review and resolution.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    sessionId: str(),
    category: str(),
    severity: str(),
    reportedBy: str(),
    reportedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccommodationRequest = defineObject({
  apiName: "AccommodationRequest",
  displayName: "Accommodation Request",
  pluralDisplayName: "Accommodation Requests",
  description: "An accessibility accommodation request for a participant in a test session.",
  primaryKeyPropertyApiName: "accommodationId",
  titlePropertyApiName: "accommodationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accommodationId: str(),
    participantId: str(),
    sessionId: str(),
    accommodationType: str(),
    isApproved: bool(),
    approvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionProctorAssignments = defineLink({
  apiName: "sessionProctorAssignments",
  one: {
    object: objTestSession,
    metadata: {
      apiName: "proctorAssignments",
      displayName: "proctorAssignments",
      pluralDisplayName: "proctorAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProctorAssignment,
    metadata: {
      apiName: "testSession",
      displayName: "testSession",
      pluralDisplayName: "testSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionAttendanceRecords = defineLink({
  apiName: "sessionAttendanceRecords",
  one: {
    object: objTestSession,
    metadata: {
      apiName: "attendanceRecords",
      displayName: "attendanceRecords",
      pluralDisplayName: "attendanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttendanceRecord,
    metadata: {
      apiName: "testSession",
      displayName: "testSession",
      pluralDisplayName: "testSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionSafetyConcerns = defineLink({
  apiName: "sessionSafetyConcerns",
  one: {
    object: objTestSession,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "testSession",
      displayName: "testSession",
      pluralDisplayName: "testSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionAccommodationRequests = defineLink({
  apiName: "sessionAccommodationRequests",
  one: {
    object: objTestSession,
    metadata: {
      apiName: "accommodationRequests",
      displayName: "accommodationRequests",
      pluralDisplayName: "accommodationRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccommodationRequest,
    metadata: {
      apiName: "testSession",
      displayName: "testSession",
      pluralDisplayName: "testSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionSupplyAllocations = defineLink({
  apiName: "sessionSupplyAllocations",
  one: {
    object: objTestSession,
    metadata: {
      apiName: "supplyItems",
      displayName: "supplyItems",
      pluralDisplayName: "supplyItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyItem,
    metadata: {
      apiName: "testSession",
      displayName: "testSession",
      pluralDisplayName: "testSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionRegisterTestSession = defineCreateObjectAction({
  objectType: objTestSession,
  apiName: "register-test-session",
  displayName: "Register Test Session",
  description: "Formally register a new test session in the registry, marking it as registered and eligible for proctor assignments.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    sessionName: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignProctorToSession = defineCreateObjectAction({
  objectType: objProctorAssignment,
  apiName: "assign-proctor-to-session",
  displayName: "Assign Proctor to Session",
  description: "Create a proctor assignment linking a proctor to a test session with specified role and seating.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    proctorId: reqStr(),
    sessionId: reqStr(),
    role: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogParticipantCheckIn = defineCreateObjectAction({
  objectType: objAttendanceRecord,
  apiName: "log-participant-check-in",
  displayName: "Log Participant Check-In",
  description: "Record a participant check-in event for a test session with timestamp.",
  status: "active",
  parameterConfiguration: {
    attendanceId: reqStr(),
    participantId: reqStr(),
    sessionId: reqStr(),
    checkInTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Report and flag a safety concern during test administration for review and resolution.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    sessionId: reqStr(),
    category: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAccommodationRequest = defineCreateObjectAction({
  objectType: objAccommodationRequest,
  apiName: "approve-accommodation-request",
  displayName: "Approve Accommodation Request",
  description: "Approve a pending accessibility accommodation request for a test session participant.",
  status: "active",
  parameterConfiguration: {
    accommodationId: reqStr(),
    participantId: reqStr(),
    sessionId: reqStr(),
    accommodationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTestSession = defineCreateObjectAction({
  objectType: objTestSession,
  apiName: "verify-test-session",
  displayName: "Verify Test Session",
  description: "Mark a registered test session as verified after passing all governor integrity checks.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    sessionName: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
