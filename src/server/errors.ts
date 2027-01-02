/** A refusal that the person is told about. `code` is for our apps, `message` is for people. */
export class Refusal extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly more: Record<string, unknown> = {},
  ) {
    super(message);
    this.name = "Refusal";
  }
  /** By its name: Next loads this file more than once, so the class of one that reaches a route can be another copy. */
  static is = (e: unknown): e is Refusal => e instanceof Error && e.name === "Refusal";
}
