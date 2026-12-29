import { query } from "./_generated/server";
import { cars } from "./lib/cars";

export const list = query({
  args: {},
  handler: () => cars,
});
