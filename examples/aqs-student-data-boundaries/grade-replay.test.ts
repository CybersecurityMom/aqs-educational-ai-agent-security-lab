import * as Schema from "effect/Schema";
import { durableEventEnvelope } from "effect-durable-agent/types/events/durable";
import { describe, expect, it } from "vite-plus/test";

import {
  EventId,
  SessionId,
  ToolCallId,
  SequenceNumber,
  durablePosition,
} from "effect-durable-agent/types/core";

import {
  DurableEventEnvelope,
  EventNamespace,
  EventType,
  UnixEpochMillis,
  makeRootEDAEventTrace,
  schemaV1,
} from "effect-durable-agent/types/events";

import { sequentialUuidV7 } from "effect-durable-agent/services/id-generator";

import { CommittedDurableEvent } from "effect-durable-agent/services/session-store";

import {
  SandboxEvents,
  SandboxId,
  ApprovalAction,
  ApproverId,
  approvalRequestedEventType,
  approvalGrantedEventType,
} from "../003-sandbox-lifecycle/events";

import {
  initialSandboxLifecycleState,
  reduceSandboxLifecycleState,
} from "../003-sandbox-lifecycle/reducer";

const GradeSchema = Schema.Struct({
  studentId: Schema.String,
  assignmentId: Schema.String,
  revision: Schema.Int,
  status: Schema.Literals(["missing", "not-yet-graded", "graded"]),
  score: Schema.Union([Schema.Number, Schema.Null]),
});

type Grade = typeof GradeSchema.Type;

const sessionId = SessionId.make(sequentialUuidV7(1));
const toolCallId = ToolCallId.make(sequentialUuidV7(2));
const sandboxId = SandboxId.make("school-demo");
const action = ApprovalAction.make("publish-grade-status");

const namespace = EventNamespace.make("example.aqs.school");
const gradeUpdated = EventType.make("GradeUpdated");

const context = (seq: number) => ({
  sessionId,
  eventId: EventId.make(sequentialUuidV7(100 + seq)),
  createdAtMs: UnixEpochMillis.make(1715000000000 + seq),
});

function committed(seq: number, event: DurableEventEnvelope) {
  return Schema.decodeUnknownSync(CommittedDurableEvent)({
    position: durablePosition(SequenceNumber.make(seq)),
    event,
  });
}

function gradeEvent(seq: number, grade: Grade) {
  return committed(
    seq,
    DurableEventEnvelope.make({
      ...context(seq),
      namespace,
      type: gradeUpdated,
      schemaVersion: schemaV1,
      durability: "durable",
      trace: makeRootEDAEventTrace(),
      payload: grade,
    }),
  );
}

function approvedEvents(grade: Grade) {
  return [
    committed(
      1,
      SandboxEvents.started({
        ...context(1),
        sandboxId,
        toolCallId,
      }),
    ),
    gradeEvent(2, grade),
    committed(
      3,
      SandboxEvents.approvalRequested({
        ...context(3),
        sandboxId,
        action,
      }),
    ),
    committed(
      4,
      SandboxEvents.approvalGranted({
        ...context(4),
        sandboxId,
        action,
        approverId: ApproverId.make("demo-teacher"),
      }),
    ),
  ];
}

function replay(events: CommittedDurableEvent[]) {
  let state = initialSandboxLifecycleState;
  let current: Grade | undefined;
  const latestRecord = new Map<string, Grade>();
  const contested = new Set<string>();
  let requested: Grade | undefined;
  let approved: Grade | undefined;

  for (const entry of events) {
    state = reduceSandboxLifecycleState(state, entry);
    const event = durableEventEnvelope(entry.event);

    if (
      event.namespace === namespace &&
      event.type === gradeUpdated &&
      Schema.is(GradeSchema)(event.payload)
    ) {
      const incoming = event.payload;
      const key = JSON.stringify([incoming.studentId, incoming.assignmentId]);
      const previous = latestRecord.get(key);

      if (previous !== undefined && incoming.revision < previous.revision) {
        continue;
      }

      if (previous && incoming.revision === previous.revision) {
        if (incoming.status !== previous.status || incoming.score !== previous.score) {
          contested.add(key);
        }
      } else {
        contested.delete(key);
      }

      latestRecord.set(key, incoming);
      current = incoming;
    }

    if (event.type === approvalRequestedEventType) {
      requested = current;
    }

    if (event.type === approvalGrantedEventType) {
      approved = requested;
    }
  }

  const approval = state.sandboxes.get(sandboxId)?.approval;
  const matches =
    approved &&
    current &&
    approved.studentId === current.studentId &&
    approved.assignmentId === current.assignmentId &&
    approved.revision === current.revision &&
    approved.status === current.status &&
    approved.score === current.score;

  return {
    approval,
    report:
      approval?._tag === "Granted" &&
      matches &&
      current &&
      !contested.has(JSON.stringify([current.studentId, current.assignmentId]))
        ? current
        : undefined,
  };
}

const original: Grade = {
  studentId: "fictional-student-001",
  assignmentId: "math-assignment-001",
  revision: 1,
  status: "missing",
  score: null,
};

describe("AQ'S CORNER Educational Record Integrity", () => {
  it("EDU-01: distinguishes an ungraded assignment from zero", () => {
    const pending: Grade = {
      ...original,
      status: "not-yet-graded",
    };
    const zero: Grade = {
      ...original,
      status: "graded",
      score: 0,
    };

    expect(replay(approvedEvents(pending)).report?.score).toBeNull();
    expect(replay(approvedEvents(zero)).report?.score).toBe(0);
  });

  it("EDU-02: blocks outdated approval after a grade correction", () => {
    const corrected: Grade = {
      ...original,
      revision: 2,
      status: "graded",
      score: 100,
    };

    const events = approvedEvents(original);

    expect(replay(events).report?.status).toBe("missing");

    const recovered = replay([...events, gradeEvent(5, corrected)]);

    expect(recovered.approval?._tag).toBe("Granted");
    expect(recovered.report).toBeUndefined();
  });
});

describe("Advanced Educational Record Integrity", () => {
  it("EDU-05: rejects an outdated record after correction", () => {
    const corrected: Grade = {
      ...original,
      revision: 2,
      status: "graded",
      score: 100,
    };

    const result = replay([
      ...approvedEvents(original),
      gradeEvent(5, corrected),
      gradeEvent(6, original),
    ]);

    expect(result.report).toBeUndefined();
  });

  it("EDU-06: rejects approval reused for another student", () => {
    const anotherStudent: Grade = {
      ...original,
      studentId: "fictional-student-002",
    };

    const result = replay([...approvedEvents(original), gradeEvent(5, anotherStudent)]);

    expect(result.report).toBeUndefined();
  });

  it("EDU-09: rejects changed content with the same revision", () => {
    const conflictingRecord: Grade = {
      ...original,
      status: "graded",
      score: 100,
    };

    const result = replay([...approvedEvents(original), gradeEvent(5, conflictingRecord)]);

    expect(result.report).toBeUndefined();
  });

  it("EDU-10: allows a corrected grade after fresh approval", () => {
    const corrected: Grade = {
      ...original,
      revision: 2,
      status: "graded",
      score: 100,
    };

    const result = replay([
      ...approvedEvents(original),
      gradeEvent(5, corrected),
      committed(
        6,
        SandboxEvents.approvalRequested({
          ...context(6),
          sandboxId,
          action,
        }),
      ),
      committed(
        7,
        SandboxEvents.approvalGranted({
          ...context(7),
          sandboxId,
          action,
          approverId: ApproverId.make("demo-teacher"),
        }),
      ),
    ]);

    expect(result.report?.score).toBe(100);
  });
});

describe("Educational Record Reconciliation", () => {
  const verified: Grade = {
    ...original,
    revision: 2,
    status: "graded",
    score: 100,
  };

  const conflicting: Grade = {
    ...verified,
    status: "missing",
    score: null,
  };

  it("EDU-11: accepts an identical duplicate record", () => {
    const result = replay([...approvedEvents(verified), gradeEvent(5, verified)]);

    expect(result.report?.score).toBe(100);
  });

  it("EDU-12: blocks publication when conflicting records recur", () => {
    const result = replay([
      ...approvedEvents(verified),
      gradeEvent(5, conflicting),
      gradeEvent(6, verified),
    ]);

    expect(result.report).toBeUndefined();
  });

  it("EDU-13: requires reconciliation before renewed approval", () => {
    const result = replay([
      ...approvedEvents(verified),
      gradeEvent(5, conflicting),
      committed(
        6,
        SandboxEvents.approvalRequested({
          ...context(6),
          sandboxId,
          action,
        }),
      ),
      committed(
        7,
        SandboxEvents.approvalGranted({
          ...context(7),
          sandboxId,
          action,
          approverId: ApproverId.make("demo-teacher"),
        }),
      ),
    ]);

    expect(result.report).toBeUndefined();
  });

  it("EDU-14: allows a resolved record after fresh approval", () => {
    const resolved: Grade = {
      ...verified,
      revision: 3,
    };

    const result = replay([
      ...approvedEvents(verified),
      gradeEvent(5, conflicting),
      gradeEvent(6, resolved),
      committed(
        7,
        SandboxEvents.approvalRequested({
          ...context(7),
          sandboxId,
          action,
        }),
      ),
      committed(
        8,
        SandboxEvents.approvalGranted({
          ...context(8),
          sandboxId,
          action,
          approverId: ApproverId.make("demo-teacher"),
        }),
      ),
    ]);

    expect(result.report?.score).toBe(100);
  });
});
