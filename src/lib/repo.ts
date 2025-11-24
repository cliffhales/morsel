import { db } from './db/local';
import type { Entry, Preset } from './types';
import { v4 as uuidv4 } from 'uuid';

export class MorselRepo {
    static async getEntriesByDate(date: string): Promise<Entry[]> {
        return await db.entries
            .where('date')
            .equals(date)
            .filter(e => !e.deleted)
            .reverse()
            .sortBy('createdAt');
    }

    static async getHistory(days: number = 14): Promise<{ date: string; total: number }[]> {
        const result: { date: string; total: number }[] = [];
        const today = new Date();

        for (let i = 0; i < days; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];

            const entries = await this.getEntriesByDate(dateStr);
            const total = entries.reduce((sum, e) => sum + e.calories, 0);
            result.push({ date: dateStr, total });
        }
        return result;
    }

    static async addCalories(calories: number, note?: string, date?: string): Promise<void> {
        const now = new Date();
        const entry: Entry = {
            id: uuidv4(),
            calories,
            note,
            createdAt: now.getTime(),
            date: date || now.toISOString().split('T')[0]
        };
        await db.entries.add(entry);
    }

    static async softDeleteEntry(id: string): Promise<void> {
        await db.entries.update(id, { deleted: true });
    }

    static async listPresets(): Promise<Preset[]> {
        const presets = await db.presets.orderBy('order').toArray();
        if (presets.length === 0) {
            await this.seedPresets();
            return await db.presets.orderBy('order').toArray();
        }
        return presets;
    }

    static async upsertPreset(preset: Preset): Promise<void> {
        await db.presets.put(preset);
    }

    static async deletePreset(id: string): Promise<void> {
        await db.presets.delete(id);
    }

    static async reorderPresets(presets: Preset[]): Promise<void> {
        await db.transaction('rw', db.presets, async () => {
            for (let i = 0; i < presets.length; i++) {
                await db.presets.update(presets[i].id, { order: i });
            }
        });
    }

    private static async seedPresets(): Promise<void> {
        const defaults: Preset[] = [
            { id: uuidv4(), label: 'Small', calories: 100, emoji: '🍎', order: 0 },
            { id: uuidv4(), label: 'Medium', calories: 200, emoji: '🥪', order: 1 },
            { id: uuidv4(), label: 'Large', calories: 500, emoji: '🍱', order: 2 }
        ];
        await db.presets.bulkAdd(defaults);
    }
}
