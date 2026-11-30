import { requireEnv } from "./env";
export const users = {
  standard: {
    username: requireEnv("SAUCE_USER"),
    password: requireEnv("SAUCE_PASSWORD"),
  },
  lockedOut: {
    username: requireEnv("SAUCE_LOCKED_USER"),
    password: requireEnv("SAUCE_PASSWORD"),
  },
  invalid: { username: "nobody", password: "wrong" },
  emptyUsername: { username: "", password: requireEnv("SAUCE_PASSWORD") },
  emptyPassword: { username: requireEnv("SAUCE_VISUAL_USER"), password: "" },
};
