// Shared contracts for the Room feature.

export interface Room {
    id: string;
    code: string;
    title?: string;
    createdAt: string;
    updatedAt: string;
}

export type RoomCode = string;

export interface CreateRoomRequest {
    title?: string;
}

export interface CreateRoomResponse {
    room: Room;
}

export interface JoinRoomRequest {
    code: RoomCode;
}

export interface JoinRoomResponse {
    room: Room;
    identity: string;
}

export interface GetRoomResponse {
    room: Room;
}