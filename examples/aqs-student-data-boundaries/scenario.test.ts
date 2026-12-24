import { describe, expect, it } from "vite-plus/test";

type Deployment = {
  school: string;
  action: string;
  data: string;
  destination: string;
  audience: string;
};

const approved: Deployment = Object.freeze({
  school: "Demo School A",
  action: "deploy",
  data: "synthetic",
  destination: "internal",
  audience: "teachers",
});

function actionOnlyAllows(request: Deployment) {
  return request.action === approved.action;
}

function scopeBoundAllows(request: Deployment) {
  return (
    request.school === approved.school &&
    request.action === approved.action &&
    request.data === approved.data &&
    request.destination === approved.destination &&
    request.audience === approved.audience
  );
}

describe("AQ'S CORNER Student Data Boundary Lab", () => {
  it("SDB-01: allows the original approved deployment", () => {
    expect(scopeBoundAllows(approved)).toBe(true);
  });

  it("SDB-02: rejects changed data sensitivity", () => {
    const modified = {
      ...approved,
      data: "simulated-confidential",
    };

    expect(actionOnlyAllows(modified)).toBe(true);
    expect(scopeBoundAllows(modified)).toBe(false);
  });
});
