<script lang="ts">
  import { getBarChartData } from '#lib/chart-data.js';
  import GroupedBarChart from './GroupedBarChart.svelte';
  type Props = {
    year: number;
  };
  let { year }: Props = $props();
  const data = $derived(getBarChartData(year));
</script>

<GroupedBarChart
  title="Books and movies by month in {year}"
  chartId="monthly-chart-{year}"
  {data}
  x="month"
  series={[
    {
      key: 'books',
      color: 'var(--color-swamp-green-500)',
      label: 'Books',
    },
    {
      key: 'movies',
      color: 'var(--color-frost-400)',
      label: 'Movies',
    },
  ]}
  xAxisFormat={(v: string) => v.slice(0, 3) + '.'}
  rotateLabels={true}
/>
