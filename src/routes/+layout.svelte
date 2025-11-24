<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>

<div class="min-h-screen bg-gray-50 text-gray-900 font-sans">
  <nav class="bg-white shadow-sm sticky top-0 z-10">
    <div class="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
      <a href="/" class="font-bold text-lg text-orange-600">Morsel</a>
      <div class="flex gap-4 text-sm font-medium text-gray-600">
        <a href="/" class="hover:text-orange-600 transition-colors">Today</a>
        <a href="/history" class="hover:text-orange-600 transition-colors">History</a>
        <a href="/settings" class="hover:text-orange-600 transition-colors">Settings</a>
      </div>
    </div>
  </nav>

  <main class="max-w-md mx-auto px-4 py-6">
    {@render children()}
  </main>
</div>
