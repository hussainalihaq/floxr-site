/** Sends a PDF straight to private storage in parts, retrying dropped ones. */
export type Upload = { token: string; partBytes: number; done: Set<number>; sent: number };

/** The server refused the file itself, so trying again won't help. */
export class UploadRejected extends Error {}

const PARALLEL = 3;
const TRIES = 5;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function call(path: string, body: object) {
  const res = await fetch(`/api/requests/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const reply = await res.json().catch(() => ({}));
  if (res.status === 403) throw new UploadRejected('The upload timed out.');
  if (res.status === 422) throw new UploadRejected(reply.error);
  if (!res.ok) throw new Error(reply.error || 'Upload failed');
  return reply;
}

function put(url: string, blob: Blob, onBytes: (bytes: number) => void): Promise<void> {
  // XMLHttpRequest, because fetch can't report upload progress.
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url);
    xhr.upload.onprogress = (e) => onBytes(e.loaded);
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error(`Storage replied ${xhr.status}`)));
    xhr.onerror = () => reject(new Error('Network error'));
    xhr.ontimeout = xhr.onerror;
    xhr.timeout = 10 * 60_000;
    xhr.send(blob);
  });
}

async function retry<T>(work: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (error instanceof UploadRejected || attempt === TRIES) throw error;
      await wait(1000 * 2 ** (attempt - 1));
    }
  }
}

export async function uploadPdf(file: File, upload: Upload, onProgress: (percent: number) => void): Promise<void> {
  const { token, partBytes, done } = upload;
  const count = Math.ceil(file.size / partBytes);
  const queue = Array.from({ length: count }, (_, i) => i + 1).filter((n) => !done.has(n));
  const inFlight = new Map<number, number>();
  let failed = false;

  const report = () => {
    const moving = [...inFlight.values()].reduce((a, b) => a + b, 0);
    // 100% is kept for when the server confirms the whole file.
    onProgress(Math.min(99, Math.floor(((upload.sent + moving) / file.size) * 100)));
  };

  const worker = async () => {
    for (let part = queue.shift(); part && !failed; part = queue.shift()) {
      const n = part;
      const blob = file.slice((n - 1) * partBytes, n * partBytes);
      await retry(async () => {
        const { url } = await call('parts', { token, part: n });
        await put(url, blob, (bytes) => { inFlight.set(n, bytes); report(); });
      }).catch((error) => { failed = true; throw error; }).finally(() => inFlight.delete(n));
      done.add(n);
      upload.sent += blob.size;
      report();
    }
  };
  // Let every worker settle first, so a retry never overlaps an old one.
  const results = await Promise.allSettled(Array.from({ length: PARALLEL }, worker));
  const bad = results.find((r) => r.status === 'rejected');
  if (bad) throw (bad as PromiseRejectedResult).reason;

  await retry(() => call('complete', { token }));
}
