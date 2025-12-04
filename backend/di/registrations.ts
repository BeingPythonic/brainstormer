import { container } from "./container";
import { createLogger } from "@backend/observability/logger";
import { createMetricsRegistry } from "@backend/observability/metrics";
import { createTracer } from "@backend/observability/tracing";

export function registerDependencies(): void {
    container.register("logger", () => createLogger());
    container.register("metrics", () => createMetricsRegistry());
    container.register("tracer", () => createTracer());
}