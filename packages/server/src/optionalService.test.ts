import assert from "node:assert/strict";
import test from "node:test";
import { startOptionalService } from "./optionalService.js";

test("isolates optional startup and cleanup failures", async () => {
  const events: string[] = [];
  const result = await startOptionalService(
    async () => { events.push("start"); throw new Error("fixture startup fault"); },
    async () => { events.push("cleanup"); throw new Error("fixture cleanup fault"); },
    (phase) => { events.push(phase); }
  );
  assert.equal(result, undefined);
  assert.deepEqual(events, ["start", "startup_failed", "cleanup", "cleanup_failed"]);
});

test("returns the started service and does not clean it up on success", async () => {
  const service = { stop: async () => {} };
  const unexpected = () => assert.fail("unexpected cleanup or failure");
  assert.equal(await startOptionalService(async () => service, unexpected, unexpected), service);
});
