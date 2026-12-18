<script lang="ts">
  import { getReadingLogsDesc } from '#lib/collections.js';
  import MonthlyBarChart from '#lib/components/MonthlyBarChart.svelte';

  const years = getReadingLogsDesc().map((log) => log.year);
</script>

<svelte:head>
  <title>Stats | Grant Montgomery</title>
  <meta name="description" content="Pretty graphs of my media consumption history" />
</svelte:head>
<main>
  <h1 class="mb-12 text-3xl font-bold text-snow-300">Yearly stats</h1>
  <div class="space-y-8">
    {#each years as year (year)}
      <MonthlyBarChart {year} />
    {/each}
  </div>
</main>
