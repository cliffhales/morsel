export type UUID = string;

export interface Entry {
    id: UUID;
    calories: number;
    note?: string;
    createdAt: number; // timestamp
    date: string; // YYYY-MM-DD for easy querying
    deleted?: boolean;
}

export interface Preset {
    id: UUID;
    label: string;
    calories: number;
    emoji: string;
    order: number;
}
