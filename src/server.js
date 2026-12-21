import express from 'express';
import itemRoutes from './routes/itemRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(requestLogger);
app.use(express.json());
app.use('/api/items', itemRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`API running on http://localhost:${PORT}`);
});
