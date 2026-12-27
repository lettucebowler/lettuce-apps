---
title: 'The big 26'
date: 2026-12-21
published: true
tags:
  - vibe-check
---

<script lang="ts">
    import BookCover from '#lib/components/BookCover.svelte';
    import MoviePoster from'#lib/components/MoviePoster.svelte';
    import BookLink from '#lib/components/BookLink.svelte';
    import MovieLink from '#lib/components/MovieLink.svelte';
    import MonthlyBarChart from '#lib/components/MonthlyBarChart.svelte';
    import YearlyBarChart from '#lib/components/YearlyBarChart.svelte';
    import { getBooksByYear, getMoviesByYear, getBookById } from '#lib/collections';

    const year = 2026;
    const years = [year -1, year];
    const bookCount = getBooksByYear(year).length;
    const movieCount = getMoviesByYear(year).length
</script>

## The stats

I read more this year than I have probably read in any previous 5-year span of my life. I managed to read <span class="font-bold text-antique-brass-500">{bookCount}</span> books this year, more than 4x what I read last year. I set myself a goal of reading 24 books and completd that task by the end of April. I don't think I would increase my goal next year, though. My intention is to enjoy reading and not meet any quoata, so going forward I am unlikely to set myself a specific number. I might try to branch out by setting a goal to read more in a specific genre, though. I didn't set myself a goal or go out of my way to watch more movies, but it was also a big movie year for me as well, totalling to <span class="font-bold text-antique-brass-500">{movieCount}</span>!

<div class="not-prose">
  <YearlyBarChart {years} />
</div>

I have a tendency to swing in and out of my hobbies and interests but my reading habit seems to have stuck. There were some months where I read more than others, but every month I managed to read at least 3 books.

<div class="not-prose">
  <MonthlyBarChart {year} />
</div>

## The standouts

<section>
  <h3>Dungeon Crawler Carl</h3>
  <div class="min-[400px]:float-left max-w-50 mr-4 mt-2 mb-4">
    <BookLink isbn="9780593820247" class="mb-auto block w-full max-w-60 flex-1 @min-[18.5rem]:max-w-40 @min-[18.5rem]:flex-1">
      <BookCover isbn="9780593820247" title="Dungeon Crawler Carl"/>
    </BookLink>
  </div>
  <p class="mt-0!">
    I'm not afraid to admit that I am one of those guys who got back into reading because of Dungeon Crawler Carl. Once I started reading it I just couldn't stop. I got through 3 books in a week and was caught up with the series by mid-February. This series has its fair share of faults and would have benefited greatly from a stronger (or just any at all) editorial pass when it switched formats from web serial to published book. My favorite one is book 7 and I think it really hits its stride in book 3. That's a hard sell though. It's unfortunate how poorly book one does at selling you on the rest of the series.
  </p>
</section>
<br clear="left">

<section>
  <h3>His Dark Materials</h3>
  <div class="min-[400px]:float-left max-w-50 mr-4 mt-2 mb-4">
    <BookLink isbn="9780440418603" class="mb-auto block w-full max-w-60 flex-1 @min-[18.5rem]:max-w-40 @min-[18.5rem]:flex-1">
      <BookCover isbn="9780440418603" title="The Golden Compass"/>
    </BookLink>
  </div>
  <p class="mt-0!">
    I enjoyed the series as a whole but in particular loved the third and final book of the trilogy, The Amber Spyglass. I resonated with the central message Phillip Pullman was trying to tell quite a lot.
  </p>
</section>
<br clear="left">

<section>
  <h3>Yesteryear</h3>
  <div class="min-[400px]:float-left max-w-50 mr-4 mt-2 mb-4">
    <BookLink isbn="9780593804216" class="mb-auto block w-full max-w-60 flex-1 @min-[18.5rem]:max-w-40 @min-[18.5rem]:flex-1">
      <BookCover isbn="9780593804216" title="Yesteryear"/>
    </BookLink>
  </div>
  <p class="mt-0!">
    I didn't read a lot of newly-published books this year but of the few that I did, this one certain takes first prize. It was so much better than I expected it to be.
  </p>
</section>
<br clear="left">

<section>
  <h3>Rental Family</h3>
  <div class="min-[400px]:float-left max-w-50 mr-4 mt-2 mb-4">
    <MovieLink tmdb="1208348" class="mb-auto block w-full max-w-60 flex-1 @min-[18.5rem]:max-w-40 @min-[18.5rem]:flex-1">
      <MoviePoster tmdb="1208348" title="Rental Family"/>
    </MovieLink>
  </div>
  <p class="mt-0!">
    I had been meaning to watch this since it came out last year but never got around to it. If I wasn't smiling I was crying. A good story about human connection. The twist got me good. Highly recommend.
  </p>
</section>
<br clear="left">

<section>
  <h3>The Drama</h3>
  <div class="min-[400px]:float-left max-w-50 mr-4 mt-2 mb-4">
    <MovieLink tmdb="1325734" class="mb-auto block w-full max-w-60 flex-1 @min-[18.5rem]:max-w-40 @min-[18.5rem]:flex-1">
      <MoviePoster tmdb="1325734" title="The Drama"/>
    </MovieLink>
  </div>
  <p class="mt-0!">
    This movie tries to make the viewer think about the concept of unconditional love but doesn't really come to a conclusion. I think that's okay and maybe even preferable. It also makes you think about how flawed we all are when you peel off the facade that we all put up, and our hypocrasy to judge others when those flaws are revealed while continuing to hide our own. I think the ending wasn't particularly satisfying but it made me think so I liked it. You should give it a try.
  </p>
</section>
<br clear="left">
