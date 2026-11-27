import { env } from './config/env.js';
import app from './app.js';

app.listen(env.PORT, () => {
  console.log(`[server] Running on http://localhost:${env.PORT}`);
  console.log(`[server] ENV: ${env.NODE_ENV}`);
  console.log(`[server] Docs: http://localhost:${env.PORT}/api-docs`);
});
