// Shared contracts for the Room feature.
// Aligns with the current backend Room persistence model and routes.

export interface Room {
    id: string;
    code: string;
    name?: string | null;
    description?: string | null;
    ownerId?: string | null;
    isActive: boolean;
    createdAt: string;      // ISO string
    expiresAt?: string | null; // ISO string if provided
}

export type RoomCode = string;

export interface CreateRoomRequest {
    name?: string;
    description?: string;
    ownerId?: string;
    expiresAt?: string; // ISO string
}

export interface CreateRoomResponse {
    room: Room;
}

export interface JoinRoomRequest {
    code: RoomCode;
}

export interface JoinRoomResponse {
    room: Room;
    identity?: string; // placeholder until identity assignment is implemented
}

export interface GetRoomResponse {
    room: Room;
}
