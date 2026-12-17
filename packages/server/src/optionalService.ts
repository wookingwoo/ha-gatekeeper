// An auxiliary listener must not make the primary app unavailable when
// its runtime resources cannot be prepared.
export async function startOptionalService<T>(
  start: () => Promise<T>,
  cleanup: () => Promise<void>,
  report: (phase: "startup_failed" | "cleanup_failed") => void
): Promise<T | undefined> {
  try {
    return await start();
  } catch {
    report("startup_failed");
    try {
      await cleanup();
    } catch {
      report("cleanup_failed");
    }
    return undefined;
  }
}
