<script lang="ts">
    import { onMount } from "svelte";
    import {
        today,
        totalToday,
        presets,
        loadDay,
        loadPresets,
        addCalories,
        removeEntry,
    } from "$lib/stores/entries";
    import { fade, slide } from "svelte/transition";

    let customCalories = $state<number | null>(null);
    let customNote = $state("");

    onMount(async () => {
        await loadDay();
        await loadPresets();
    });

    function handlePreset(calories: number, note: string) {
        addCalories(calories, note);
    }

    function handleCustomAdd() {
        if (customCalories && customCalories > 0) {
            addCalories(customCalories, customNote);
            customCalories = null;
            customNote = "";
        }
    }
</script>

<div class="space-y-8">
    <!-- Header -->
    <header class="text-center py-8">
        <h1 class="text-6xl font-bold text-gray-900 tracking-tighter">
            {$totalToday}
            <span class="text-lg text-gray-500 font-normal block mt-2"
                >kcal today</span
            >
        </h1>
    </header>

    <!-- Presets Grid -->
    <section class="grid grid-cols-3 gap-4">
        {#each $presets as preset (preset.id)}
            <button
                class="flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:scale-105 transition-all active:scale-95 border border-gray-100"
                onclick={() => handlePreset(preset.calories, preset.emoji)}
            >
                <span class="text-3xl mb-1">{preset.emoji}</span>
                <span class="text-sm font-medium text-gray-600"
                    >{preset.calories}</span
                >
            </button>
        {/each}
    </section>

    <!-- Custom Entry -->
    <section class="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div class="flex gap-3">
            <input
                type="number"
                placeholder="0"
                bind:value={customCalories}
                class="w-24 p-3 bg-gray-50 rounded-xl text-center font-bold text-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
                type="text"
                placeholder="Note (optional)"
                bind:value={customNote}
                class="flex-1 p-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                onkeydown={(e) => e.key === "Enter" && handleCustomAdd()}
            />
            <button
                class="bg-orange-500 text-white p-3 rounded-xl font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onclick={handleCustomAdd}
                disabled={!customCalories}
            >
                Add
            </button>
        </div>
    </section>

    <!-- History List -->
    <section class="space-y-3">
        <h2
            class="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1"
        >
            Recent Entries
        </h2>
        {#if $today.length === 0}
            <p class="text-center text-gray-400 py-8 italic">
                No morsels yet today.
            </p>
        {:else}
            <div class="space-y-2">
                {#each $today as entry (entry.id)}
                    <div
                        transition:slide|local
                        class="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 group"
                    >
                        <div class="flex items-center gap-3">
                            <span class="font-bold text-gray-900"
                                >{entry.calories}</span
                            >
                            {#if entry.note}
                                <span class="text-gray-500 text-sm"
                                    >{entry.note}</span
                                >
                            {/if}
                        </div>
                        <button
                            class="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-1"
                            onclick={() => removeEntry(entry.id)}
                            aria-label="Delete entry"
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
        {/if}
    </section>
</div>
