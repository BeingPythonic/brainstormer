import { container } from "./container";
import { createLogger } from "../observability/logger";
import { createMetricsRegistry } from "../observability/metrics";
import { createTracer } from "../observability/tracing";
import { getDb, getPool } from "../database";

export function registerDependencies(): void {
  container.register("logger", () => createLogger());
  container.register("metrics", () => createMetricsRegistry());
  container.register("tracer", () => createTracer());

  container.register("db.pool", () => getPool());
  container.register("db", () => getDb());
}