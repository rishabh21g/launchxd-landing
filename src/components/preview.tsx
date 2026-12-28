import { RELEASED } from "@/lib/release";

/** Under a picture of the app that people do not have yet. */
export const Preview = () => (RELEASED ? null : <p className="mt-4 text-center text-sm text-muted-foreground">Preview of the next version</p>);
