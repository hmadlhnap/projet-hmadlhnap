import "server-only";

const RETRY_DELAYS_MS = [500, 1500];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetches from the WordPress API and THROWS when WordPress does not answer.
 *
 * Do not catch this error and return an empty value: with ISR, a thrown error
 * makes Next.js keep serving the last good page. Returning null or [] instead
 * would turn real tours into 404 pages and remove them from the sitemap.
 *
 * A 400 is returned as is: WordPress uses it for a page number out of range.
 */
export async function fetchWordPress(
  url: URL,
  init: RequestInit,
): Promise<Response> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
    if (attempt > 0) {
      await wait(RETRY_DELAYS_MS[attempt - 1]);
    }

    let response: Response;

    try {
      response = await fetch(url, init);
    } catch (error) {
      lastError = error;
      continue;
    }

    if (response.ok || response.status === 400) {
      return response;
    }

    lastError = new Error(
      `WordPress answered ${response.status} for ${url.pathname}`,
    );

    const canRetry =
      response.status >= 500 ||
      response.status === 429 ||
      response.status === 408;

    if (!canRetry) {
      break;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`WordPress is not reachable for ${url.pathname}`);
}
