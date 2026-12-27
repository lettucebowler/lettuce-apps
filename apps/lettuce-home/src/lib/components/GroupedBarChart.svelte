<script lang="ts" generics="TData = Record<string, number>">
  import { BarChart } from 'layerchart';
  type Props = {
    title?: string;
    data: TData[];
    series: {
      label: string;
      color: string;
      key: Extract<keyof TData, string>;
    }[];
    x: Extract<keyof TData, string>;
    xAxisFormat?: (v: string) => string;
    rotateLabels?: boolean;
    chartId: string;
  };

  let props: Props = $props();

  const defaultXAxisFormat = (v: string) => v;

  let width = $state(0);
  let isNarrow = $derived(width > 0 && width < 400);
  let doRotateLabels = $derived(isNarrow && (props.rotateLabels ?? false));
</script>

<div class="-mx-4 space-y-8 rounded-lg bg-charade-950 p-2 sm:mx-0 sm:p-4" bind:clientWidth={width}>
  {#if props.title}
    <h2 class="text-center text-xl font-bold">{props.title}</h2>
  {/if}
  <div id={props.chartId} class="h-75">
    <BarChart
      data={props.data}
      series={props.series}
      seriesLayout="group"
      x={props.x}
      props={{
        xAxis: {
          classes: {
            tickLabel: 'font-light! sm:font-medium! stroke-transparent!',
          },
          format: props.xAxisFormat ?? defaultXAxisFormat,
          tickLabelProps: {
            dy: doRotateLabels ? 4 : 8,
            rotate: doRotateLabels ? -45 : 0,
            textAnchor: 'end',
            fontSize: '2',
          },
        },
        yAxis: { format: 'metric' },
        tooltip: {
          header: { format: 'none' },
          root: {
            class: 'bg-charade-900 text-charade-50',
          },
          item: {
            class: 'text-charade-50',
          },
          hideTotal: true,
        },
        bars: {
          strokeWidth: 0,
          insets: {
            x: 2,
          },
        },
      }}
      legend
      height={300}
    ></BarChart>
  </div>
</div>

<style>
  :global(:where(.lc-axis-label, .lc-axis-tick-label)) {
    font-size: 13px;
    stroke: var(--color-charade-50);
    stroke-width: 0.75px;
    font-weight: 400;
  }
</style>
