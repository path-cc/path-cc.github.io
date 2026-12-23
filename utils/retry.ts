/** How many times a build-time content request is tried before the error is thrown. */
const ATTEMPTS = 4;
/** The pause before the first retry; it doubles before each one after that. */
const BASE_DELAY_MS = 1_000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Runs `load`, retrying with exponential backoff (1 s, 2 s, 4 s) when it
 * rejects, and throws the last error once every attempt has failed.
 *
 * Every call this site makes to the `@chtc/web-components` GitHub getters
 * goes through here, so one dropped DNS lookup or connection reset during a
 * static build does not fail the whole export. The getters do not cache a
 * rejected request, so each attempt makes a fresh one.
 */
export async function withRetry<T>(label: string, load: () => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      return await load();
    } catch (error) {
      lastError = error;
      if (attempt === ATTEMPTS) break;
      const delay = BASE_DELAY_MS * 2 ** (attempt - 1);
      console.warn(
        `${label} failed (attempt ${attempt} of ${ATTEMPTS}); retrying in ${delay} ms:`,
        error instanceof Error ? error.message : error
      );
      await sleep(delay);
    }
  }
  throw lastError;
}

export default withRetry;
