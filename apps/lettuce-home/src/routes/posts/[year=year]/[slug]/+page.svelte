<script lang="ts">
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>{data.meta.title} | Grant Montgomery</title>
</svelte:head>
<main class="max-w-screen-md">
  <header>
    <h1 class="text-3xl font-bold">{data.meta.title}</h1>
    <div class="inline">
      <time class="mb-0 inline text-sm font-light text-charade-100">
        {new Date(data.meta.date).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC',
        })}
      </time>
      <nav class="inline">
        <ul class="m-0! inline-flex list-none gap-2 p-0!">
          {#each data.meta.tags as tag (tag)}
            <li class="m-0! p-0!">
              <a href="/tag/{tag}" class="inline-flex text-frost-100! hover:underline">#{tag}</a>
            </li>
          {/each}
        </ul>
      </nav>
    </div>
  </header>
  <div
    class="prose mt-4 mb-40 max-w-screen-md prose-brand prose-headings:font-bold prose-h1:mb-8 prose-h1:text-3xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:mt-4 prose-h3:mb-2 prose-h3:text-lg prose-h3:font-bold prose-a:cursor-pointer prose-a:text-putty-500 prose-img:w-full prose-picture:my-0"
  >
    <data.content />
  </div>
</main>
