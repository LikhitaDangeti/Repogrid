import { readServerEnv } from "./lib/server-env";

export function register() {
  readServerEnv();
}
