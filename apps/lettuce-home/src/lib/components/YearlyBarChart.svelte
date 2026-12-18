<script lang="ts">
  import { getBooksByYear, getMoviesByYear } from '#lib/collections.js';
  import GroupedBarChart from './GroupedBarChart.svelte';

  type Props = {
    years: number[];
  };

  let { years }: Props = $props();

  const data = $derived(
    years.map((year) => {
      const books = getBooksByYear(year).length;
      const movies = getMoviesByYear(year).length;
      return {
        year,
        books,
        movies,
      };
    }),
  );
</script>

<GroupedBarChart
  title="Books and movies by year"
  chartId="yearly-chart-{years.join(';')}"
  {data}
  x="year"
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
/>
