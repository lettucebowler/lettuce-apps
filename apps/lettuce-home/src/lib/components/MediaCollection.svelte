<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    children?: Snippet;
    header?: Snippet;
  };

  let { children, header }: Props = $props();
</script>

<div class="@container">
  {#if header}
    {@render header()}
  {/if}
  <div
    class="grid grid-cols-1 gap-x-2 gap-y-4 sm:grid-cols-[repeat(auto-fill,minmax(10.75rem,1fr))] lg:gap-x-4 lg:gap-y-6"
  >
    {@render children?.()}
  </div>
</div>
