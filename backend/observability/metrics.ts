export interface Counter {
    inc(value?: number): void;
}

export interface MetricsRegistry {
    createCounter(name: string, help: string): Counter;
}

export function createMetricsRegistry(): MetricsRegistry {
    return {
        createCounter: () => ({
            inc: () => {}
        })
    };
}