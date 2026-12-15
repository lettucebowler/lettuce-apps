<script lang="ts">
  import { LettuceAvatar } from '@lettuce-apps-packages/svelte-common';
  import GameSummary from './GameSummary.svelte';
  import { browser } from '$app/env';
  import { getGameNum } from '#lib/Wordlettuce/utils.js';
  import { infiniteScroll } from './infinite-scroll.svelte.js';
  import { getGameResults, getProfileData } from '#lib/api-wordlettuce.js';
  import { page } from '$app/state';
  import { sessionQuery } from '../../auth.remote';
  import { hydratable } from 'svelte';
  import { appName } from '#lib/app-constants.js';

  const { params } = $props();
  const gameNum = getGameNum();
  const start = page.url.searchParams.get('start') ? (Number(page.url.searchParams.get('start')) ?? gameNum) : gameNum;
  let session = await sessionQuery();
  let profileData = $derived(
    await hydratable('profileData', () => getProfileData({ user: params.profileUser, start })),
  );
  let isSelf = $derived(session.authenticated ? session.user?.username === profileData.profileUser : false);
  let pages = $derived([{ results: profileData.pastResults, start: profileData.start, next: profileData.next }]);

  async function getResults() {
    const next = pages.at(-1)?.next;
    if (!next) {
      return;
    }
    const nextPage = await getGameResults({ userID: profileData.profileUserID, start: next, limit: 64 });
    pages = pages.concat({ start: nextPage.start, next: nextPage.next, results: nextPage.results });
  }
</script>

<svelte:head>
  <title>{params.profileUser} | {appName}</title>
</svelte:head>
<svelte:body
  {@attach infiniteScroll({
    distance: 1000,
    cb: () => {
      getResults();
    },
    immediate: true,
    disabled: false,
  })}
/>
<main class="w-full space-y-8">
  <section class="mt-14">
    <figure class="flex flex-col gap-2">
      <div class="text-snow-300 bg-charade-700 mx-auto h-40 w-40 overflow-hidden rounded-3xl text-3xl shadow-lg">
        <LettuceAvatar name={profileData.profileUser} />
      </div>
      <figcaption class="text-snow-300 mt-4 mb-2 text-center text-xl font-semibold">
        {profileData.profileUser}
        {#if isSelf}
          <a
            class="text-snow-100 grid h-full items-center rounded-xl text-base font-medium capitalize hover:underline"
            href="/signout"
          >
            Sign out
          </a>
        {/if}
      </figcaption>
    </figure>
  </section>

  {#if profileData.currentResults.length}
    <section class="space-y-4">
      <h1 class="text-snow-300 text-center text-3xl font-bold">Recent Games</h1>
      <p class="text-snow-300 text-center text-xl">
        These games contribute to {profileData.profileUser}'s rolling 7-day score of {profileData.currentResults.reduce(
          (accumulator, currentValue) => accumulator + currentValue.score,
          0,
        )}
      </p>
      <div
        class="mx-auto grid w-full grid-cols-2 gap-2 px-1 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-4"
      >
        {#each profileData.currentResults as gameResult (gameResult)}
          <div
            class={[
              [7, 4].includes(profileData.currentResults.length) && 'sm:w-[calc((100%-36px)/4)]',
              [6, 5, 3].includes(profileData.currentResults.length) && 'sm:w-[calc((100%-24px)/4)]',
              [2].includes(profileData.currentResults.length) && 'sm:w-[calc((100%-12px)/4)]',
              [1].includes(profileData.currentResults.length) && 'sm:w-[25%]',
            ]}
          >
            <GameSummary {...gameResult} enableShare={isSelf} />
          </div>
        {/each}
      </div>
    </section>
  {/if}

  {#if profileData.pastResults.length}
    <section class="space-y-4">
      <h2 class="text-snow-300 text-center text-3xl font-bold">Play History</h2>
      <div class="grid w-full grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-x-2 px-1 sm:gap-x-3 sm:gap-y-4">
        {#if pages.length}
          {#each pages ?? [] as page (page)}
            {#each page.results as gameResult (gameResult)}
              <GameSummary {...gameResult} enableShare={isSelf} />
            {/each}
          {/each}
        {/if}
        {#if browser && pages?.at(-1)?.next && profileData.start === gameNum}
          <div class="col-span-2 flex flex-col items-center gap-2 sm:col-span-3">
            <svg
              class="text-snow-100 h-8 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="text-charade-800" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <p class="text-snow-100 text-center text-xl font-medium">loading...</p>
          </div>
        {:else if profileData.start < gameNum || !browser}
          <nav class="col-span-2 flex justify-end gap-2 sm:col-span-3">
            {#if profileData.start < gameNum}
              <a
                href="?start={gameNum}"
                title="Back to start"
                class="text-snow-300 mr-auto text-lg font-medium hover:underline"
              >
                Back to start
              </a>
            {/if}
            {#if profileData.next}
              <a
                href="?start={profileData.next}&prevStart={profileData.start}"
                title="Next"
                class="text-snow-300 text-lg font-medium hover:underline"
              >
                Next
              </a>
            {/if}
          </nav>
        {/if}
      </div>
    </section>
  {/if}

  {#if !profileData.profileUserID}
    <p class="text-snow-300 text-center text-xl">
      This user was not found, but if we did find them, they'd have a pretty cool auto-generated avatar!
    </p>
  {:else if !profileData.currentResults.length && !profileData.pastResults.length}
    <div class="text-snow-300 col-span-3 text-center text-lg font-medium">This user has no play history</div>
  {/if}
</main>
