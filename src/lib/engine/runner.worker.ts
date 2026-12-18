import { executeCase } from '@/lib/engine/guest';

self.onmessage = async (event: MessageEvent) => {
  const result = await executeCase({ ...event.data, signal: new AbortController().signal });
  self.postMessage(result);
};
