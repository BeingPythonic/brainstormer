// lightweight di container. easy for AI to work with and very predictable. no external libraries

export type Factory<T> = (c: Container) => T;

export class Container {
    private readonly registry = new Map<string, Factory<unknown>>();
    private readonly cache = new Map<string, unknown>();

    register<T>(key: string, factory: Factory<T>): void {
        if (this.registry.has(key)) {
            throw new Error(`Dependency '${key}' is already registered.`);
        }
        this.registry.set(key, factory);
    }

    resolve<T>(key: string): T {
        if (this.cache.has(key)) {
            return this.cache.get(key) as T;
        }

        const factory = this.registry.get(key);
        if (!factory) {
            throw new Error(`No dependency registered for key '${key}'.`);
        }

        const instance = factory(this) as T;
        this.cache.set(key, instance);

        return instance;
    }
}

// global container instance. tests and feature modules can make their own if needed.
export const container = new Container();