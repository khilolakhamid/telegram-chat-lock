/** Lottie animation (decompressed TGS). */
export type LottieAnimationData = Record<string, unknown> & { w: number; h: number; layers: unknown[] };

const cache = new Map<string, Promise<LottieAnimationData>>();

async function fetchTgs(url: string): Promise<LottieAnimationData> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`TGS request failed: HTTP ${response.status} (${url})`);

  const bytes = new Uint8Array(await response.arrayBuffer());
  const isGzip = bytes[0] === 0x1f && bytes[1] === 0x8b;
  let text: string;
  if (isGzip) {
    if (typeof DecompressionStream === 'undefined') throw new Error('TGS decode failed: no DecompressionStream');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    text = await new Response(stream).text();
  } else {
    text = new TextDecoder().decode(bytes);
  }

  const data = JSON.parse(text) as Partial<LottieAnimationData>;
  if (typeof data.w !== 'number' || typeof data.h !== 'number' || !Array.isArray(data.layers)) {
    throw new Error('TGS decode failed: not a Lottie animation');
  }
  return data as LottieAnimationData;
}

/** Fetches and decompresses a TGS file; results are cached per URL. */
export function loadTgs(url: string): Promise<LottieAnimationData> {
  let pending = cache.get(url);
  if (!pending) {
    pending = fetchTgs(url);
    cache.set(url, pending);
    pending.catch(() => cache.delete(url));
  }
  return pending;
}
