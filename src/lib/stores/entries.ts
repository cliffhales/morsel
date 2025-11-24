import { writable, derived } from 'svelte/store';
import { MorselRepo } from '../repo';
import type { Entry, Preset } from '../types';

export const today = writable<Entry[]>([]);
export const presets = writable<Preset[]>([]);

export const totalToday = derived(today, ($today) => {
    return $today.reduce((sum, entry) => sum + entry.calories, 0);
});

export async function loadDay() {
    const now = new Date().toISOString().split('T')[0];
    const entries = await MorselRepo.getEntriesByDate(now);
    today.set(entries);
}

export async function loadPresets() {
    const items = await MorselRepo.listPresets();
    presets.set(items);
}

export async function addCalories(calories: number, note?: string) {
    await MorselRepo.addCalories(calories, note);
    await loadDay();
}

export async function removeEntry(id: string) {
    await MorselRepo.softDeleteEntry(id);
    await loadDay();
}

export async function createPreset(preset: Preset) {
    await MorselRepo.upsertPreset(preset);
    await loadPresets();
}

export async function deletePreset(id: string) {
    await MorselRepo.deletePreset(id);
    await loadPresets();
}

export async function reorder(newPresets: Preset[]) {
    presets.set(newPresets); // Optimistic update
    await MorselRepo.reorderPresets(newPresets);
    await loadPresets(); // Reload to confirm
}
