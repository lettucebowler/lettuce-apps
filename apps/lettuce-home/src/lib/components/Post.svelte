<script lang="ts">
  import type { Post } from '#content-collections';

  type Props = {
    heading?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    headingClassname?: string;
  } & Post;

  let {
    slug,
    title,
    summary,
    tags,
    date,
    heading = 'h3',
    headingClassname = 'text-xl text-swamp-green-500 hover:underline font-medium',
  }: Props = $props();
</script>

<div>
  <svelte:element this={heading} class={headingClassname}><a href="/posts/{slug}">{title}</a></svelte:element>
  <p class="-mt-1 mb-1 flex max-w-120 flex-wrap items-end gap-x-2 font-light text-charade-200">
    <time>
      {new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'utc',
      })}
    </time>
    {#each tags as tag}
      <a href="/tag/{tag}" class="inline-flex text-frost-100 hover:underline">#{tag}</a>
    {/each}
  </p>
  {#if summary}
    <p class="font-light text-charade-100">{summary}</p>
  {/if}
</div>
