import "dotenv/config";
import { createApp } from "./app";
import { env } from "./env";

const app = createApp();

app.listen(env().PORT, () => {
  console.log(`API running on port ${env().PORT}`);
});