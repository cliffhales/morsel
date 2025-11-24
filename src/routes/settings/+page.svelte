<script lang="ts">
    import { onMount } from "svelte";
    import {
        presets,
        loadPresets,
        createPreset,
        deletePreset,
        reorder,
    } from "$lib/stores/entries";
    import { flip } from "svelte/animate";
    import { v4 as uuidv4 } from "uuid";

    let newLabel = $state("");
    let newEmoji = $state("");
    let newCalories = $state<number | null>(null);

    onMount(async () => {
        await loadPresets();
    });

    async function handleAdd() {
        if (newLabel && newEmoji && newCalories) {
            await createPreset({
                id: uuidv4(),
                label: newLabel,
                emoji: newEmoji,
                calories: newCalories,
                order: $presets.length,
            });
            newLabel = "";
            newEmoji = "";
            newCalories = null;
        }
    }

    function move(index: number, direction: -1 | 1) {
        const newPresets = [...$presets];
        if (index + direction < 0 || index + direction >= newPresets.length)
            return;

        const temp = newPresets[index];
        newPresets[index] = newPresets[index + direction];
        newPresets[index + direction] = temp;

        reorder(newPresets);
    }
</script>

<div class="space-y-8">
    <header class="py-4">
        <h1 class="text-2xl font-bold text-gray-900">Settings</h1>
    </header>

    <section class="space-y-4">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wider">
            Presets
        </h2>

        <div class="space-y-2">
            {#each $presets as preset, index (preset.id)}
                <div
                    animate:flip={{ duration: 200 }}
                    class="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100"
                >
                    <div class="flex flex-col gap-1">
                        <button
                            onclick={() => move(index, -1)}
                            class="text-gray-300 hover:text-gray-600 disabled:opacity-30"
                            disabled={index === 0}>▲</button
                        >
                        <button
                            onclick={() => move(index, 1)}
                            class="text-gray-300 hover:text-gray-600 disabled:opacity-30"
                            disabled={index === $presets.length - 1}>▼</button
                        >
                    </div>
                    <div class="flex-1 flex items-center gap-3">
                        <span class="text-2xl">{preset.emoji}</span>
                        <div>
                            <div class="font-bold text-gray-900">
                                {preset.calories}
                            </div>
                            <div class="text-xs text-gray-500">
                                {preset.label}
                            </div>
                        </div>
                    </div>
                    <button
                        onclick={() => deletePreset(preset.id)}
                        class="text-gray-300 hover:text-red-500 p-2"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                clip-rule="evenodd"
                            />
                        </svg>
                    </button>
                </div>
            {/each}
        </div>

        <div class="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
            <h3 class="text-sm font-bold text-gray-500">Add New Preset</h3>
            <div class="grid grid-cols-2 gap-3">
                <input
                    type="text"
                    placeholder="Label (e.g. Pizza)"
                    bind:value={newLabel}
                    class="p-2 rounded-lg border border-gray-200"
                />
                <input
                    type="text"
                    placeholder="Emoji (e.g. 🍕)"
                    bind:value={newEmoji}
                    class="p-2 rounded-lg border border-gray-200"
                />
                <input
                    type="number"
                    placeholder="Calories"
                    bind:value={newCalories}
                    class="col-span-2 p-2 rounded-lg border border-gray-200"
                />
            </div>
            <button
                onclick={handleAdd}
                disabled={!newLabel || !newEmoji || !newCalories}
                class="w-full bg-gray-900 text-white p-3 rounded-lg font-bold hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
                Create Preset
            </button>
        </div>
    </section>
</div>
