let workerStartPromise: Promise<void> | undefined;

export function startMockWorker() {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (!import.meta.env.DEV || import.meta.env.VITE_ENABLE_MSW === "false") {
    return Promise.resolve();
  }

  workerStartPromise ??= import("./browser")
    .then(({ worker }) =>
      worker.start({
        onUnhandledRequest: "bypass",
      }),
    )
    .then(() => undefined);

  return workerStartPromise;
}
