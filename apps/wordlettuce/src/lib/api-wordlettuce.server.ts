import { getRequestEvent } from '$app/server';
import ky, { HTTPError } from 'ky';
import * as v from 'valibot';
import type { GameResult } from './types';
import { API_WORDLETTUCE_TOKEN } from '$app/env/private';
import { PUBLIC_API_WORDLETTUCE_HOST } from '$app/env/public';

function createAPIWordlettuceClient() {
  const event = getRequestEvent();
  console.log(API_WORDLETTUCE_TOKEN);
  return ky.create({
    prefix: PUBLIC_API_WORDLETTUCE_HOST,
    fetch: event.fetch,
    headers: {
      Authorization: `Bearer ${API_WORDLETTUCE_TOKEN}`,
    },
  });
}

export async function saveGame({
  userID,
  gameNum,
  answers,
}: SaveGameInput): Promise<[SaveGameOutput, null] | [null, { message: string }]> {
  try {
    const client = createAPIWordlettuceClient();
    const saveGameResponse = await client
      .post<SaveGameOutput>('/v1/game-results', { json: { userID, gameNum, answers } })
      .json();
    return [saveGameResponse, null];
  } catch (error) {
    if (error instanceof HTTPError) {
      const json = await error.data;
      console.log(json);
      return [null, { message: json.message }];
    }
    if (error instanceof Error) {
      return [null, { message: error.message }];
    }
    return [null, { message: 'Unexpected error' }];
  }
}

export type SaveGameInput = {
  userID: number;
  gameNum: number;
  answers: string;
};
export type SaveGameOutput = {
  gameNum: number;
  userID: number;
  answers: string;
  attempts: number;
};

export type GetGameResultsOutput = {
  limit: number;
  start: number;
  next: number;
  results: Array<GameResult>;
};
export const GetGameResultsInput = v.object({
  username: v.optional(v.string()),
  userID: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
  start: v.pipe(v.number(), v.integer(), v.minValue(0)),
});
export type GetGameResultsInput = v.InferOutput<typeof GetGameResultsInput>;
