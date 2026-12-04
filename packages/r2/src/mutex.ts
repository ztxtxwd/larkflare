/** Serialises asynchronous work on one shared queue. */
export class Mutex {
  private tail: Promise<unknown> = Promise.resolve()

  runExclusive<T>(fn: () => Promise<T> | T): Promise<T> {
    const run = this.tail.then(fn, fn)
    this.tail = run.catch(() => undefined)
    return run
  }
}
