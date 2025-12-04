export interface Tracer {
    startSpan(name: string): Span;
}

export interface Span {
    end(): void;
}

export function createTracer(): Tracer {
    return {
        startSpan: () => ({
            end: () => {}
        })
    };
}