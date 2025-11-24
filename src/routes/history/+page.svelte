<script lang="ts">
    import { onMount } from "svelte";
    import { MorselRepo } from "$lib/repo";
    import { fade } from "svelte/transition";

    let history = $state<{ date: string; total: number }[]>([]);

    onMount(async () => {
        history = await MorselRepo.getHistory(14);
    });

    function formatDate(dateStr: string): string {
        const date = new Date(dateStr);
        const today = new Date();
        if (dateStr === today.toISOString().split("T")[0]) return "Today";
        return date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
        });
    }
</script>

<div class="space-y-6">
    <header class="py-4">
        <h1 class="text-2xl font-bold text-gray-900">History</h1>
    </header>

    <div class="space-y-3">
        {#each history as day}
            <div
                class="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100"
            >
                <span class="font-medium text-gray-600"
                    >{formatDate(day.date)}</span
                >
                <span class="font-bold text-gray-900 text-lg"
                    >{day.total}
                    <span class="text-xs text-gray-400 font-normal">kcal</span
                    ></span
                >
            </div>
        {/each}
    </div>
</div>
