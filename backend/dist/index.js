import { createApp } from "./app.js";
import { env } from "./config/env.js";
const app = createApp();
app.listen(env.PORT, () => {
    console.log(`CodeQuest API listening on port ${env.PORT}`);
});
//# sourceMappingURL=index.js.map