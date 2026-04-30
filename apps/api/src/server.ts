import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? "4000");
const app = await createApp();

await app.listen(port);

console.log(`churchos api listening on http://localhost:${port}`);
