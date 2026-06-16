import app from './src/app.js';
import { config } from './config/environment.js';

// Isolate the server binding layer away from Express logic so testing stays fast and isolated
app.listen(config.port, () => {
  console.log(`🚀 API System running in [${config.env}] mode on http://localhost:${config.port}`);
});
