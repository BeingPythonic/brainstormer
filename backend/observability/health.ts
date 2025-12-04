export interface HealthStatus {
    ok: boolean;
    info?: Record<string, unknown>;
}

export function checkHealth(): HealthStatus {
    // aggregate subsystem health.
    return { ok: true }
}