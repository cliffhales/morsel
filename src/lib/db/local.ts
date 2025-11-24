import Dexie, { type Table } from 'dexie';
import type { Entry, Preset } from './../types';

export class MorselDB extends Dexie {
    entries!: Table<Entry>;
    presets!: Table<Preset>;

    constructor() {
        super('MorselDB');
        this.version(1).stores({
            entries: 'id, date, createdAt',
            presets: 'id, order'
        });
    }
}

export const db = new MorselDB();
